import { QueryClient } from '@tanstack/react-query';
import { useAppStore } from '@/stores/appStore';

// Custom error handler for React Query
const errorHandler = (error: unknown) => {
  const addToast = useAppStore.getState().addToast;

  let message = 'An unexpected error occurred';

  if (error instanceof Error) {
    message = error.message;
  } else if (typeof error === 'string') {
    message = error;
  }

  addToast({
    type: 'error',
    title: 'Error',
    message,
    duration: 5000
  });
};

// Create query client with healthcare-specific configuration
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Healthcare data requires fresh information
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 30 * 60 * 1000, // 30 minutes (previously cacheTime)

      // Retry configuration for critical healthcare data
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (client errors)
        if (error instanceof Error && 'status' in error) {
          const status = (error as { status: number }).status;
          if (status >= 400 && status < 500) {
            return false;
          }
        }

        // Retry up to 3 times for other errors
        return failureCount < 3;
      },

      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),

      // Error handling
      onError: errorHandler,

      // Refetch on window focus for critical healthcare data
      refetchOnWindowFocus: true,

      // Network error recovery
      refetchOnReconnect: true
    },
    mutations: {
      // Optimistic updates for better UX
      onError: errorHandler,

      // Retry failed mutations once
      retry: 1,
      retryDelay: 1000
    }
  }
});

// Query keys factory for consistent key management
export const queryKeys = {
  // Patient queries
  patients: {
    all: ['patients'] as const,
    lists: () => [...queryKeys.patients.all, 'list'] as const,
    list: (params: Record<string, unknown>) =>
      [...queryKeys.patients.lists(), params] as const,
    details: () => [...queryKeys.patients.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.patients.details(), id] as const,
    search: (query: string) =>
      [...queryKeys.patients.all, 'search', query] as const
  },

  // User queries
  users: {
    all: ['users'] as const,
    profile: (userId: string) =>
      [...queryKeys.users.all, 'profile', userId] as const
  },

  // Settings queries
  settings: {
    all: ['settings'] as const,
    general: () => [...queryKeys.settings.all, 'general'] as const
  }
} as const;

// Prefetch utilities for better performance
export const prefetchPatientList = async (
  params: Record<string, unknown> = {}
) => {
  const { mockPatientService } = await import('@/data/mockPatients');

  return queryClient.prefetchQuery({
    queryKey: queryKeys.patients.list(params),
    queryFn: () => mockPatientService.getPatients(params),
    staleTime: 5 * 60 * 1000 // 5 minutes
  });
};

export const prefetchPatientDetail = async (patientId: string) => {
  const { mockPatientService } = await import('@/data/mockPatients');

  return queryClient.prefetchQuery({
    queryKey: queryKeys.patients.detail(patientId),
    queryFn: () => mockPatientService.getPatientById(patientId),
    staleTime: 10 * 60 * 1000 // 10 minutes for detailed view
  });
};

// Cache invalidation helpers
export const invalidatePatientQueries = () => {
  queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
};

export const invalidatePatientList = () => {
  queryClient.invalidateQueries({ queryKey: queryKeys.patients.lists() });
};

export const invalidatePatientDetail = (patientId: string) => {
  queryClient.invalidateQueries({
    queryKey: queryKeys.patients.detail(patientId)
  });
};

// Background sync for offline/online scenarios
export const syncPatientData = async () => {
  try {
    await queryClient.refetchQueries({
      queryKey: queryKeys.patients.all,
      type: 'active'
    });
  } catch (error) {
    // Log error in development, use proper error tracking in production
    if (process.env.NODE_ENV === 'development') {
      console.error('Failed to sync patient data:', error);
    }
  }
};

// Export for testing
export { errorHandler };
