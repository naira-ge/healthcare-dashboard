/**
 * Patients List Page
 * Main patient management interface with search, filtering, and pagination
 */

'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { PatientListPage } from '@/components/patients/PatientListPage';

export default function PatientsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        {/* Patient List with search, filter, sorting, and pagination - TAKE_HOME_TASK.md Part 2 */}
        <PatientListPage />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
