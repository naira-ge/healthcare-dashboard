/**
 * Patients List Page
 * Main patient management interface with search, filtering, and pagination
 */

'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { PatientList } from '@/components/patients/PatientList';

export default function PatientsPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <div className='space-y-6'>
          {/* Page Header */}
          <div>
            <h1 className='text-2xl font-bold text-neutral-900'>Patients</h1>
            <p className='text-neutral-600'>
              Manage and monitor all patients in your healthcare facility.
            </p>
          </div>

          {/* Patient List Component */}
          <PatientList />
        </div>
      </DashboardLayout>
    </QueryClientProvider>
  );
}
