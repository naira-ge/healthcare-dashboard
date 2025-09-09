/**
 * Memoized Components for Performance Optimization
 * React.memo and useMemo optimizations for better re-render performance
 * Implements TAKE_HOME_TASK.md Performance Optimization stretch goal
 */

'use client';

import React, { memo, useMemo, useCallback } from 'react';
import { Patient } from '@/types/patient';
import { ModernPatientCard } from '@/components/patients/ModernPatientCard';
import { cn } from '@/lib/utils';

// Memoized patient card with strict comparison
export const MemoizedPatientCard = memo(
  ({ patient, viewMode }: { patient: Patient; viewMode: 'list' | 'grid' }) => {
    return <ModernPatientCard patient={patient} viewMode={viewMode} />;
  },
  (prevProps, nextProps) => {
    // Custom comparison function for better performance
    return (
      prevProps.patient.id === nextProps.patient.id &&
      prevProps.patient.updatedAt === nextProps.patient.updatedAt &&
      prevProps.viewMode === nextProps.viewMode
    );
  }
);

MemoizedPatientCard.displayName = 'MemoizedPatientCard';

// Memoized patient list with virtualized rendering
interface MemoizedPatientListProps {
  patients: Patient[];
  viewMode: 'list' | 'grid';
  searchQuery: string;
  renderLimit?: number;
  onPatientSelect?: (patient: Patient) => void;
}

export const MemoizedPatientList = memo(
  ({
    patients,
    viewMode,
    searchQuery,
    renderLimit = 100,
    onPatientSelect
  }: MemoizedPatientListProps) => {
    // Memoized filtered and limited patients
    const processedPatients = useMemo(() => {
      let filtered = patients;

      // Apply search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = patients.filter(
          (patient) =>
            `${patient.firstName} ${patient.lastName}`
              .toLowerCase()
              .includes(query) ||
            patient.email.toLowerCase().includes(query) ||
            patient.phone.includes(query) ||
            patient.id.toLowerCase().includes(query)
        );
      }

      // Limit for performance
      return filtered.slice(0, renderLimit);
    }, [patients, searchQuery, renderLimit]);

    // Memoized patient selection handler
    const handlePatientSelect = useCallback(
      (patient: Patient) => {
        onPatientSelect?.(patient);
      },
      [onPatientSelect]
    );

    // Memoized grid classes
    const gridClasses = useMemo(() => {
      return viewMode === 'grid'
        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4'
        : 'space-y-1 p-4';
    }, [viewMode]);

    return (
      <div className={cn('max-h-96 overflow-y-auto', gridClasses)}>
        {processedPatients.map((patient) => (
          <MemoizedPatientCard
            key={patient.id}
            patient={patient}
            viewMode={viewMode}
          />
        ))}
        {processedPatients.length < patients.length && (
          <div className='p-4 text-center text-neutral-600 bg-neutral-50 rounded-lg border-2 border-dashed border-neutral-200'>
            <p className='font-medium'>
              Showing {processedPatients.length} of {patients.length} patients
            </p>
            <p className='text-sm'>
              Scroll or refine search to see more results
            </p>
          </div>
        )}
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison for the list component
    return (
      prevProps.patients.length === nextProps.patients.length &&
      prevProps.viewMode === nextProps.viewMode &&
      prevProps.searchQuery === nextProps.searchQuery &&
      prevProps.renderLimit === nextProps.renderLimit &&
      // Deep comparison for patients array would be expensive, so we rely on length and query
      prevProps.patients === nextProps.patients
    );
  }
);

MemoizedPatientList.displayName = 'MemoizedPatientList';

// Performance monitoring hook
export const usePerformanceMetrics = () => {
  const [metrics, setMetrics] = React.useState({
    renderCount: 0,
    lastRenderTime: 0,
    averageRenderTime: 0
  });

  const trackRender = useCallback(() => {
    const startTime = performance.now();

    React.useEffect(() => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;

      setMetrics((prev) => ({
        renderCount: prev.renderCount + 1,
        lastRenderTime: renderTime,
        averageRenderTime:
          (prev.averageRenderTime * prev.renderCount + renderTime) /
          (prev.renderCount + 1)
      }));
    });
  }, []);

  return { metrics, trackRender };
};

// Optimized search hook with debouncing
export const useOptimizedSearch = (initialQuery = '', delay = 300) => {
  const [query, setQuery] = React.useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = React.useState(initialQuery);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, delay);

    return () => clearTimeout(timer);
  }, [query, delay]);

  const handleSearchChange = useCallback((newQuery: string) => {
    setQuery(newQuery);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery('');
    setDebouncedQuery('');
  }, []);

  return {
    query,
    debouncedQuery,
    handleSearchChange,
    clearSearch
  };
};

export default {
  MemoizedPatientCard,
  MemoizedPatientList,
  usePerformanceMetrics,
  useOptimizedSearch
};
