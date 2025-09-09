/**
 * Edit Patient Form Page
 * Route: /patients/[id]/edit
 * Edits an existing patient using the multi-step form wizard
 */

'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { usePatient } from '@/hooks/usePatients';
import { PatientForm } from '@/components/patients/PatientForm';
import { PatientFormData } from '@/lib/validations';
import { useAppStore } from '@/stores/appStore';
import { LoadingSpinner, ErrorMessage } from '@/design-system/components/utils';
import { Button } from '@/design-system/components/forms/Button';
import { ArrowLeft } from 'lucide-react';

function EditPatientContent() {
  const params = useParams();
  const router = useRouter();
  const patientId = params.id as string;
  const { addToast } = useAppStore();

  const { data: patient, isLoading, error } = usePatient(patientId);

  const handleSubmit = async (data: PatientFormData) => {
    try {
      // The PatientForm component handles the actual submission
      // This is called after successful update
      addToast({
        type: 'success',
        title: 'Patient Updated',
        message: `Patient ${data.firstName} ${data.lastName} has been updated successfully.`
      });

      // Redirect to patient detail view
      router.push(`/patients/${patientId}`);
    } catch (error) {
      console.error('Error updating patient:', error);
      addToast({
        type: 'error',
        title: 'Update Failed',
        message: 'Failed to update patient. Please try again.'
      });
    }
  };

  const handleCancel = () => {
    router.push(`/patients/${patientId}`);
  };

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

  // Convert patient data to form data format
  const initialData: PatientFormData = {
    firstName: patient.firstName,
    lastName: patient.lastName,
    dateOfBirth: patient.dateOfBirth,
    email: patient.email,
    phone: patient.phone,
    address: patient.address,
    emergencyContact: patient.emergencyContact,
    medicalInfo: patient.medicalInfo,
    insurance: patient.insurance,
    documents: patient.documents
  };

  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className='flex items-center space-x-4'>
        <Button
          variant='ghost'
          onClick={() => router.push(`/patients/${patientId}`)}
          className='flex items-center'
        >
          <ArrowLeft className='w-4 h-4 mr-2' />
          Back to Patient
        </Button>

        <div>
          <h1 className='text-2xl font-bold text-neutral-900'>
            Edit Patient: {patient.firstName} {patient.lastName}
          </h1>
          <p className='text-neutral-600'>
            Update patient information and medical records.
          </p>
        </div>
      </div>

      {/* Patient Form */}
      <PatientForm
        patientId={patientId}
        mode='edit'
        initialData={initialData}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}

export default function EditPatientPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <EditPatientContent />
      </DashboardLayout>
    </QueryClientProvider>
  );
}
