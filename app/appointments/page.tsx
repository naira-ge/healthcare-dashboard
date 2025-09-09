'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { LazyAppointmentManagementWithFallback } from '@/components/performance/LazyComponents';

export default function AppointmentsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        {/* Lazy-loaded Appointment Management with Performance Optimization */}
        <LazyAppointmentManagementWithFallback />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
