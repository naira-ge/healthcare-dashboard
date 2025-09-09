import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  queryKeys,
  invalidatePatientQueries,
  invalidatePatientList
} from '@/lib/queryClient';
import { mockPatientService } from '@/data/mockPatients';
import { usePatientStore, usePatientActions } from '@/stores/patientStore';
import { useAppStore } from '@/stores/appStore';
import {
  Patient,
  PatientSummary,
  PaginatedResponse,
  PatientFormData
} from '@/types/patient';
import { useMemo } from 'react';

// Hook for paginated patient list with search and filters
export function usePatients() {
  const searchQuery = usePatientStore((state) => state.searchQuery);
  const filters = usePatientStore((state) => state.filters);
  const pagination = usePatientStore((state) => state.pagination);

  const queryParams = useMemo(
    () => ({
      page: pagination.page,
      limit: pagination.limit,
      search: searchQuery,
      status: filters.status === 'all' ? undefined : filters.status,
      sortBy: pagination.sortBy,
      sortOrder: pagination.sortOrder
    }),
    [searchQuery, filters, pagination]
  );

  return useQuery<PaginatedResponse<PatientSummary>>({
    queryKey: queryKeys.patients.list(queryParams),
    queryFn: () => mockPatientService.getPatients(queryParams),
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false // Avoid refetching on every focus for list view
  });
}

// Hook for single patient details
export function usePatient(patientId: string, enabled = true) {
  return useQuery<Patient | null>({
    queryKey: queryKeys.patients.detail(patientId),
    queryFn: () => mockPatientService.getPatientById(patientId),
    enabled: enabled && !!patientId,
    staleTime: 10 * 60 * 1000 // 10 minutes for patient details
  });
}

// Hook for patient search with debouncing
export function usePatientSearch(query: string, enabled = true) {
  return useQuery<PaginatedResponse<PatientSummary>>({
    queryKey: queryKeys.patients.search(query),
    queryFn: () => mockPatientService.getPatients({ search: query, limit: 10 }),
    enabled: enabled && query.length >= 2,
    staleTime: 2 * 60 * 1000 // 2 minutes for search results
  });
}

// Mutation hooks for patient operations
export function useCreatePatient() {
  const queryClient = useQueryClient();
  const addToast = useAppStore((state) => state.addToast);

  return useMutation<Patient, Error, PatientFormData>({
    mutationFn: (patientData) => mockPatientService.createPatient(patientData),

    onSuccess: (newPatient) => {
      // Invalidate and refetch patient list
      invalidatePatientList();

      // Add the new patient to the cache optimistically
      queryClient.setQueryData(
        queryKeys.patients.detail(newPatient.id),
        newPatient
      );

      addToast({
        type: 'success',
        title: 'Patient Created',
        message: `${newPatient.firstName} ${newPatient.lastName} has been successfully added.`
      });
    },

    onError: (error) => {
      addToast({
        type: 'error',
        title: 'Failed to Create Patient',
        message:
          error.message ||
          'An unexpected error occurred while creating the patient.'
      });
    }
  });
}

export function useUpdatePatient() {
  const queryClient = useQueryClient();
  const addToast = useAppStore((state) => state.addToast);

  return useMutation<
    Patient | null,
    Error,
    { id: string; updates: Partial<Patient> }
  >({
    mutationFn: ({ id, updates }) =>
      mockPatientService.updatePatient(id, updates),

    onMutate: async ({ id, updates }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({
        queryKey: queryKeys.patients.detail(id)
      });

      // Snapshot the previous value
      const previousPatient = queryClient.getQueryData(
        queryKeys.patients.detail(id)
      );

      // Optimistically update the cache
      queryClient.setQueryData(
        queryKeys.patients.detail(id),
        (old: Patient | undefined) => {
          if (!old) return old;
          return { ...old, ...updates, updatedAt: new Date().toISOString() };
        }
      );

      return { previousPatient };
    },

    onError: (error, { id }, context) => {
      // Rollback on error
      if (context?.previousPatient) {
        queryClient.setQueryData(
          queryKeys.patients.detail(id),
          context.previousPatient
        );
      }

      addToast({
        type: 'error',
        title: 'Failed to Update Patient',
        message:
          error.message ||
          'An unexpected error occurred while updating the patient.'
      });
    },

    onSuccess: (updatedPatient) => {
      if (updatedPatient) {
        // Invalidate list to reflect changes
        invalidatePatientList();

        addToast({
          type: 'success',
          title: 'Patient Updated',
          message: `${updatedPatient.firstName} ${updatedPatient.lastName} has been successfully updated.`
        });
      }
    },

    onSettled: (_data, _error, { id: patientId }) => {
      // Always refetch after error or success
      queryClient.invalidateQueries({
        queryKey: queryKeys.patients.detail(patientId)
      });
    }
  });
}

export function useDeletePatient() {
  const queryClient = useQueryClient();
  const addToast = useAppStore((state) => state.addToast);
  const { clearSelection } = usePatientActions();

  return useMutation<boolean, Error, string>({
    mutationFn: (patientId) => mockPatientService.deletePatient(patientId),

    onMutate: async (patientId) => {
      // Cancel queries and get current data for rollback
      await queryClient.cancelQueries({
        queryKey: queryKeys.patients.detail(patientId)
      });
      const previousPatient = queryClient.getQueryData(
        queryKeys.patients.detail(patientId)
      );

      // Remove from cache optimistically
      queryClient.removeQueries({
        queryKey: queryKeys.patients.detail(patientId)
      });

      return { previousPatient, patientId };
    },

    onError: (error, _patientId, context) => {
      // Rollback on error
      if (context?.previousPatient && context?.patientId) {
        queryClient.setQueryData(
          queryKeys.patients.detail(context.patientId),
          context.previousPatient
        );
      }

      addToast({
        type: 'error',
        title: 'Failed to Delete Patient',
        message:
          error.message ||
          'An unexpected error occurred while deleting the patient.'
      });
    },

    onSuccess: (success, _patientId) => {
      if (success) {
        // Invalidate list and clear selection
        invalidatePatientList();
        clearSelection();

        addToast({
          type: 'success',
          title: 'Patient Deleted',
          message: 'The patient has been successfully removed from the system.'
        });
      }
    }
  });
}

// Bulk operations
export function useBulkDeletePatients() {
  const addToast = useAppStore((state) => state.addToast);
  const { clearSelection } = usePatientActions();

  return useMutation<number, Error, string[]>({
    mutationFn: async (patientIds) => {
      let successCount = 0;
      for (const id of patientIds) {
        const success = await mockPatientService.deletePatient(id);
        if (success) successCount++;
      }
      return successCount;
    },

    onSuccess: (successCount, patientIds) => {
      invalidatePatientQueries();
      clearSelection();

      addToast({
        type: 'success',
        title: 'Bulk Delete Completed',
        message: `Successfully deleted ${successCount} of ${patientIds.length} patients.`
      });
    },

    onError: (error) => {
      addToast({
        type: 'error',
        title: 'Bulk Delete Failed',
        message: error.message || 'An error occurred during bulk deletion.'
      });
    }
  });
}

// Prefetch utility hook
export function usePrefetchPatient() {
  const queryClient = useQueryClient();

  return (patientId: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.patients.detail(patientId),
      queryFn: () => mockPatientService.getPatientById(patientId),
      staleTime: 10 * 60 * 1000
    });
  };
}

// Background sync hook for offline/online scenarios
export function usePatientSync() {
  const queryClient = useQueryClient();

  const syncPatients = () => {
    return queryClient.refetchQueries({
      queryKey: queryKeys.patients.all,
      type: 'active'
    });
  };

  return { syncPatients };
}
