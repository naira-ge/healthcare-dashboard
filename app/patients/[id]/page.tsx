/**
 * Patient Detail View Page
 * Route: /patients/[id]
 * Displays comprehensive patient information
 */

'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { usePatient } from '@/hooks/usePatients';
import { PatientDetailView } from '@/components/patients/PatientDetailView';
import { LoadingSpinner, ErrorMessage } from '@/design-system/components/utils';
import { Button } from '@/design-system/components/forms/Button';
import { Edit, ArrowLeft } from 'lucide-react';

function PatientDetailContent() {
  const params = useParams();
  const router = useRouter();
  const patientId = params.id as string;

  const { data: patient, isLoading, error } = usePatient(patientId);

  if (isLoading) {
    return (
      <div className='flex items-center justify-center py-12'>
        <div className='text-center'>
          <LoadingSpinner size='lg' />
          <p className='mt-4 text-neutral-600'>
            Loading patient information...
          </p>
        </div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className='space-y-6'>
        <div className='flex items-center space-x-4'>
          <Button
            variant='ghost'
            onClick={() => router.push('/patients')}
            className='flex items-center'
          >
            <ArrowLeft className='w-4 h-4 mr-2' />
            Back to Patients
          </Button>
        </div>

        <ErrorMessage
          message={
            error ? 'Failed to load patient information.' : 'Patient not found.'
          }
          className='max-w-md'
        />
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center space-x-4'>
          <Button
            variant='ghost'
            onClick={() => router.push('/patients')}
            className='flex items-center'
          >
            <ArrowLeft className='w-4 h-4 mr-2' />
            Back to Patients
          </Button>

          <div>
            <h1 className='text-2xl font-bold text-neutral-900'>
              {patient.firstName} {patient.lastName}
            </h1>
            <p className='text-neutral-600'>Patient ID: {patient.id}</p>
          </div>
        </div>

        <div className='flex items-center space-x-3'>
          <Button
            variant='secondary'
            onClick={() => router.push(`/patients/${patientId}/edit`)}
            className='flex items-center'
          >
            <Edit className='w-4 h-4 mr-2' />
            Edit Patient
          </Button>
        </div>
      </div>

      {/* Patient Detail View */}
      <PatientDetailView patient={patient} />
    </div>
  );
}

export default function PatientDetailPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <PatientDetailContent />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
