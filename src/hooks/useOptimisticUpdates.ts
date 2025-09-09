/**
 * Optimistic Updates Hook
 * Provides immediate UI feedback before server confirmation
 * Implements TAKE_HOME_TASK.md Real-time Features stretch goal
 */

'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getWebSocketService } from '@/services/WebSocketService';
import { useAppStore } from '@/stores/appStore';

export interface OptimisticOperation<T = any> {
  id: string;
  type: 'create' | 'update' | 'delete';
  data: T;
  originalData?: T;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
  retryCount: number;
  maxRetries: number;
}

export interface UseOptimisticUpdatesOptions {
  maxRetries?: number;
  retryDelay?: number;
  conflictResolution?: 'server-wins' | 'client-wins' | 'merge';
}

export function useOptimisticUpdates<T = any>(
  queryKey: string[],
  options: UseOptimisticUpdatesOptions = {}
) {
  const {
    maxRetries = 3,
    retryDelay = 1000,
    conflictResolution = 'server-wins'
  } = options;

  const queryClient = useQueryClient();
  const { addToast } = useAppStore();
  const webSocketService = getWebSocketService();

  const [pendingOperations, setPendingOperations] = useState<
    Map<string, OptimisticOperation<T>>
  >(new Map());

  const retryTimeouts = useRef<Map<string, NodeJS.Timeout>>(new Map());

  // Handle WebSocket messages for real-time updates
  useEffect(() => {
    const unsubscribe = webSocketService.subscribe('*', (message) => {
      if (message.type.includes('PATIENT_')) {
        handleServerUpdate(message);
      }
    });

    return unsubscribe;
  }, []);

  const handleServerUpdate = useCallback(
    (message: any) => {
      const { type, data } = message;

      setPendingOperations((prev) => {
        const newOps = new Map(prev);

        // Find matching pending operation
        for (const [opId, operation] of newOps) {
          if (
            (type === 'PATIENT_UPDATED' &&
              operation.type === 'update' &&
              operation.data.id === data.patientId) ||
            (type === 'PATIENT_CREATED' && operation.type === 'create') ||
            (type === 'PATIENT_DELETED' &&
              operation.type === 'delete' &&
              operation.data.id === data.patientId)
          ) {
            // Mark as confirmed
            newOps.set(opId, { ...operation, status: 'confirmed' });

            // Remove from pending after a short delay
            setTimeout(() => {
              setPendingOperations((current) => {
                const updated = new Map(current);
                updated.delete(opId);
                return updated;
              });
            }, 1000);

            break;
          }
        }

        return newOps;
      });

      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey });
    },
    [queryClient]
  );

  const executeOptimisticUpdate = useCallback(
    async <TData = T>(
      operation: Omit<
        OptimisticOperation<TData>,
        'id' | 'timestamp' | 'status' | 'retryCount'
      >,
      mutationFn: () => Promise<TData>,
      updateFn?: (data: TData[]) => TData[]
    ): Promise<TData> => {
      const operationId = `${operation.type}-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 11)}`;
      const fullOperation: OptimisticOperation<TData> = {
        ...operation,
        id: operationId,
        timestamp: Date.now(),
        status: 'pending',
        retryCount: 0
      };

      // Add to pending operations
      setPendingOperations(
        (prev) => new Map(prev.set(operationId, fullOperation as any))
      );

      // Apply optimistic update to cache
      if (updateFn) {
        queryClient.setQueryData(queryKey, (oldData: TData[] | undefined) => {
          if (!oldData) return oldData;
          return updateFn(oldData);
        });
      } else {
        // Default update logic based on operation type
        queryClient.setQueryData(queryKey, (oldData: TData[] | undefined) => {
          if (!oldData) return oldData;

          switch (operation.type) {
            case 'create':
              return [...oldData, operation.data];
            case 'update':
              return oldData.map((item) =>
                (item as any).id === (operation.data as any).id
                  ? operation.data
                  : item
              );
            case 'delete':
              return oldData.filter(
                (item) => (item as any).id !== (operation.data as any).id
              );
            default:
              return oldData;
          }
        });
      }

      try {
        // Execute actual mutation
        const result = await mutationFn();

        // Mark as confirmed
        setPendingOperations((prev) => {
          const newOps = new Map(prev);
          const op = newOps.get(operationId);
          if (op) {
            newOps.set(operationId, { ...op, status: 'confirmed' });
          }
          return newOps;
        });

        // Show success toast
        addToast({
          id: `success-${operationId}`,
          type: 'success',
          title: 'Update Successful',
          message: `${
            operation.type.charAt(0).toUpperCase() + operation.type.slice(1)
          } completed successfully`,
          duration: 3000
        });

        // Clean up after delay
        setTimeout(() => {
          setPendingOperations((prev) => {
            const newOps = new Map(prev);
            newOps.delete(operationId);
            return newOps;
          });
        }, 1000);

        return result;
      } catch (error) {
        console.error('Optimistic update failed:', error);

        // Mark as failed and attempt retry
        setPendingOperations((prev) => {
          const newOps = new Map(prev);
          const op = newOps.get(operationId);
          if (op && op.retryCount < maxRetries) {
            const updatedOp = {
              ...op,
              status: 'pending' as const,
              retryCount: op.retryCount + 1
            };
            newOps.set(operationId, updatedOp);

            // Schedule retry
            const timeout = setTimeout(() => {
              executeOptimisticUpdate(operation, mutationFn, updateFn);
            }, retryDelay * Math.pow(2, op.retryCount));

            retryTimeouts.current.set(operationId, timeout);
          } else {
            // Max retries reached, revert optimistic update
            newOps.set(operationId, { ...op!, status: 'failed' });
            revertOptimisticUpdate(operationId, operation);
          }
          return newOps;
        });

        throw error;
      }
    },
    [queryClient, queryKey, maxRetries, retryDelay, addToast]
  );

  const revertOptimisticUpdate = useCallback(
    (operationId: string, operation: OptimisticOperation<T>) => {
      // Revert the cache to original state
      queryClient.setQueryData(queryKey, (oldData: T[] | undefined) => {
        if (!oldData) return oldData;

        switch (operation.type) {
          case 'create':
            return oldData.filter(
              (item) => (item as any).id !== (operation.data as any).id
            );
          case 'update':
            return operation.originalData
              ? oldData.map((item) =>
                  (item as any).id === (operation.originalData as any).id
                    ? operation.originalData
                    : item
                )
              : oldData;
          case 'delete':
            return operation.originalData
              ? [...oldData, operation.originalData]
              : oldData;
          default:
            return oldData;
        }
      });

      // Show error toast
      addToast({
        id: `error-${operationId}`,
        type: 'error',
        title: 'Update Failed',
        message: `Failed to ${operation.type} after ${operation.retryCount} attempts. Changes have been reverted.`,
        duration: 5000
      });

      // Clean up
      setTimeout(() => {
        setPendingOperations((prev) => {
          const newOps = new Map(prev);
          newOps.delete(operationId);
          return newOps;
        });
      }, 2000);
    },
    [queryClient, queryKey, addToast]
  );

  const createOptimistic = useCallback(
    async (data: T, mutationFn: () => Promise<T>): Promise<T> => {
      return executeOptimisticUpdate(
        {
          type: 'create',
          data,
          maxRetries
        },
        mutationFn
      );
    },
    [executeOptimisticUpdate, maxRetries]
  );

  const updateOptimistic = useCallback(
    async (
      data: T,
      originalData: T,
      mutationFn: () => Promise<T>
    ): Promise<T> => {
      return executeOptimisticUpdate(
        {
          type: 'update',
          data,
          originalData,
          maxRetries
        },
        mutationFn
      );
    },
    [executeOptimisticUpdate, maxRetries]
  );

  const deleteOptimistic = useCallback(
    async (data: T, mutationFn: () => Promise<void>): Promise<void> => {
      await executeOptimisticUpdate(
        {
          type: 'delete',
          data,
          originalData: data,
          maxRetries
        },
        mutationFn
      );
    },
    [executeOptimisticUpdate, maxRetries]
  );

  const cancelOperation = useCallback(
    (operationId: string) => {
      const timeout = retryTimeouts.current.get(operationId);
      if (timeout) {
        clearTimeout(timeout);
        retryTimeouts.current.delete(operationId);
      }

      setPendingOperations((prev) => {
        const newOps = new Map(prev);
        const operation = newOps.get(operationId);
        if (operation) {
          revertOptimisticUpdate(operationId, operation);
        }
        return newOps;
      });
    },
    [revertOptimisticUpdate]
  );

  const getPendingOperations = useCallback(() => {
    return Array.from(pendingOperations.values());
  }, [pendingOperations]);

  const hasPendingOperations = useCallback(() => {
    return pendingOperations.size > 0;
  }, [pendingOperations]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      retryTimeouts.current.forEach((timeout) => clearTimeout(timeout));
      retryTimeouts.current.clear();
    };
  }, []);

  return {
    createOptimistic,
    updateOptimistic,
    deleteOptimistic,
    cancelOperation,
    getPendingOperations,
    hasPendingOperations,
    pendingCount: pendingOperations.size
  };
}

export default useOptimisticUpdates;
