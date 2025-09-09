/**
 * Patients List Page
 * Main patient management interface with search, filtering, and pagination
 */

'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { LazyPatientManagementWithFallback } from '@/components/performance/LazyComponents';

export default function PatientsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        {/* Lazy-loaded Patient Management with Performance Optimization */}
        <LazyPatientManagementWithFallback />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
