/**
 * New Patient Form Page
 * Route: /patients/new
 * Creates a new patient using the multi-step form wizard
 */

'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { PatientForm } from '@/components/patients/PatientForm';
import { PatientFormData } from '@/lib/validations';
import { useAppStore } from '@/stores/appStore';

export default function NewPatientPage() {
  const router = useRouter();
  const { addToast } = useAppStore();

  const handleSubmit = async (data: PatientFormData) => {
    try {
      // The PatientForm component handles the actual submission
      // This is called after successful creation
      addToast({
        type: 'success',
        title: 'Patient Created',
        message: `Patient ${data.firstName} ${data.lastName} has been created successfully.`
      });

      // Redirect to patients list
      router.push('/patients');
    } catch (error) {
      console.error('Error creating patient:', error);
      addToast({
        type: 'error',
        title: 'Creation Failed',
        message: 'Failed to create patient. Please try again.'
      });
    }
  };

  const handleCancel = () => {
    router.push('/patients');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <div className='space-y-6'>
          {/* Page Header */}
          <div>
            <h1 className='text-2xl font-bold text-neutral-900'>
              Add New Patient
            </h1>
            <p className='text-neutral-600'>
              Create a comprehensive patient record with medical history and
              contact information.
            </p>
          </div>

          {/* Patient Form */}
          <PatientForm
            mode='create'
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </DashboardLayout>
    </QueryClientProvider>
  );
}
