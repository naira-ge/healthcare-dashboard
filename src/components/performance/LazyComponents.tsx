/**
 * Lazy Loading Components
 * Code splitting and lazy loading for performance optimization
 * Implements TAKE_HOME_TASK.md Performance Optimization stretch goal
 */

'use client';

import React, { Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

// Loading component with skeleton animation
interface LoadingFallbackProps {
  className?: string;
  message?: string;
  variant?: 'skeleton' | 'spinner' | 'pulse';
  height?: string | number;
}

export const LoadingFallback: React.FC<LoadingFallbackProps> = ({
  className,
  message = 'Loading...',
  variant = 'skeleton',
  height = 'auto'
}) => {
  const baseClasses = 'flex items-center justify-center p-8';

  if (variant === 'skeleton') {
    return (
      <div
        className={cn('animate-pulse space-y-4 p-6', className)}
        style={{ height }}
      >
        <div className='h-4 bg-neutral-200 rounded w-3/4'></div>
        <div className='space-y-3'>
          <div className='h-4 bg-neutral-200 rounded'></div>
          <div className='h-4 bg-neutral-200 rounded w-5/6'></div>
          <div className='h-4 bg-neutral-200 rounded w-4/6'></div>
        </div>
        <div className='grid grid-cols-3 gap-4 mt-6'>
          <div className='h-20 bg-neutral-200 rounded'></div>
          <div className='h-20 bg-neutral-200 rounded'></div>
          <div className='h-20 bg-neutral-200 rounded'></div>
        </div>
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div
        className={cn(baseClasses, 'bg-neutral-50 rounded-lg', className)}
        style={{ height }}
      >
        <div className='text-center space-y-3 animate-pulse'>
          <div className='w-16 h-16 bg-neutral-200 rounded-full mx-auto'></div>
          <div className='h-4 bg-neutral-200 rounded w-32 mx-auto'></div>
        </div>
      </div>
    );
  }

  // Default spinner variant
  return (
    <div className={cn(baseClasses, className)} style={{ height }}>
      <div className='text-center space-y-3'>
        <Loader2 className='w-8 h-8 animate-spin text-blue-600 mx-auto' />
        <p className='text-sm text-neutral-600 font-medium'>{message}</p>
      </div>
    </div>
  );
};

// Lazy loaded components with proper fallbacks
export const LazyPatientManagement = lazy(() =>
  import('@/components/patients/PatientListPage').then((module) => ({
    default: module.PatientListPage
  }))
);

export const LazyAppointmentManagement = lazy(() =>
  import('@/components/appointments/AppointmentManagement').then((module) => ({
    default: module.AppointmentManagement
  }))
);

export const LazyUserManagement = lazy(() =>
  import('@/components/users/UserManagement').then((module) => ({
    default: module.UserManagement
  }))
);

export const LazyMemoizedPatientList = lazy(() =>
  import('@/components/performance/MemoizedComponents').then((module) => ({
    default: module.MemoizedPatientList
  }))
);

export const LazyRealTimeActivityFeed = lazy(() =>
  import('@/components/realtime/RealTimeActivityFeed').then((module) => ({
    default: module.RealTimeActivityFeed
  }))
);

export const LazyMedicalAnalytics = lazy(() =>
  import('@/components/dashboard/MedicalAnalytics').then((module) => ({
    default: module.MedicalAnalytics
  }))
);

export const LazyPatientForm = lazy(() =>
  import('@/components/patients/PatientForm').then((module) => ({
    default: module.PatientForm
  }))
);

// Higher-order component for lazy loading with error boundary
interface LazyComponentWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  errorFallback?: React.ReactNode;
  className?: string;
  loadingMessage?: string;
}

export const LazyComponentWrapper: React.FC<LazyComponentWrapperProps> = ({
  children,
  fallback,
  errorFallback,
  className,
  loadingMessage = 'Loading component...'
}) => {
  const defaultFallback = (
    <LoadingFallback
      message={loadingMessage}
      className={className}
      variant='spinner'
    />
  );

  const defaultErrorFallback = (
    <div
      className={cn(
        'p-8 text-center bg-red-50 rounded-lg border border-red-200',
        className
      )}
    >
      <div className='text-red-600 mb-2'>
        <svg
          className='w-12 h-12 mx-auto'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z'
          />
        </svg>
      </div>
      <h3 className='text-lg font-semibold text-red-900 mb-2'>
        Failed to load component
      </h3>
      <p className='text-red-700'>Please refresh the page to try again.</p>
      <button
        onClick={() => window.location.reload()}
        className='mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors'
      >
        Refresh Page
      </button>
    </div>
  );

  return (
    <ErrorBoundary fallback={errorFallback || defaultErrorFallback}>
      <Suspense fallback={fallback || defaultFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
};

// Error Boundary component
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Lazy component error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

// Pre-built lazy component wrappers for common use cases
export const LazyPatientManagementWithFallback: React.FC<{
  className?: string;
}> = ({ className }) => (
  <LazyComponentWrapper
    loadingMessage='Loading patient management...'
    className={className}
  >
    <LazyPatientManagement />
  </LazyComponentWrapper>
);

export const LazyAppointmentManagementWithFallback: React.FC<{
  className?: string;
}> = ({ className }) => (
  <LazyComponentWrapper
    loadingMessage='Loading appointment management...'
    className={className}
  >
    <LazyAppointmentManagement />
  </LazyComponentWrapper>
);

export const LazyUserManagementWithFallback: React.FC<{
  className?: string;
}> = ({ className }) => (
  <LazyComponentWrapper
    loadingMessage='Loading user management...'
    className={className}
  >
    <LazyUserManagement />
  </LazyComponentWrapper>
);

export const LazyMemoizedListWithFallback: React.FC<{
  patients: any[];
  viewMode: 'list' | 'grid';
  searchQuery: string;
  renderLimit?: number;
  className?: string;
}> = ({ patients, viewMode, searchQuery, renderLimit, className }) => (
  <LazyComponentWrapper
    loadingMessage='Loading optimized patient list...'
    className={className}
  >
    <LazyMemoizedPatientList
      patients={patients}
      viewMode={viewMode}
      searchQuery={searchQuery}
      renderLimit={renderLimit}
    />
  </LazyComponentWrapper>
);

// Dynamic import utility with preloading
export const preloadComponent = (componentImport: () => Promise<any>) => {
  // Preload on hover/focus for better UX
  return componentImport();
};

// Route-based preloading
export const preloadRouteComponents = () => {
  // Preload commonly accessed components
  if (typeof window !== 'undefined') {
    // Only preload in browser environment
    setTimeout(() => {
      preloadComponent(() => import('@/components/patients/PatientListPage'));
      preloadComponent(
        () => import('@/components/appointments/AppointmentManagement')
      );
    }, 2000); // Preload after 2 seconds
  }
};

// Hook for component preloading
export const useComponentPreloading = () => {
  const preloadPatientManagement = React.useCallback(() => {
    preloadComponent(() => import('@/components/patients/PatientListPage'));
  }, []);

  const preloadAppointmentManagement = React.useCallback(() => {
    preloadComponent(
      () => import('@/components/appointments/AppointmentManagement')
    );
  }, []);

  const preloadUserManagement = React.useCallback(() => {
    preloadComponent(() => import('@/components/users/UserManagement'));
  }, []);

  return {
    preloadPatientManagement,
    preloadAppointmentManagement,
    preloadUserManagement
  };
};

export default {
  LazyPatientManagement,
  LazyAppointmentManagement,
  LazyUserManagement,
  LazyMemoizedPatientList,
  LazyRealTimeActivityFeed,
  LazyMedicalAnalytics,
  LazyPatientForm,
  LazyComponentWrapper,
  LoadingFallback,
  preloadComponent,
  preloadRouteComponents,
  useComponentPreloading
};
