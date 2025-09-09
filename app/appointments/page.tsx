'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { HealthcareDashboard } from '@/components/patients/HealthcareDashboard';

export default function AppointmentsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        {/* Comprehensive Healthcare Dashboard with appointments focus */}
        <HealthcareDashboard />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
