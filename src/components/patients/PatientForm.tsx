/**
 * Multi-step Patient Form Wizard
 * Comprehensive patient data entry with validation, auto-save, and progress tracking
 */

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { patientFormSchema, type PatientFormData } from '@/lib/validations';
import { usePatientStore } from '@/stores/patientStore';
import { useCreatePatient, useUpdatePatient } from '@/hooks/usePatients';
import { Button } from '@/design-system/components/forms/Button';
import { LoadingSpinner } from '@/design-system/components/utils';
import {
  ChevronLeft,
  ChevronRight,
  Save,
  Check,
  AlertTriangle
} from 'lucide-react';

// Form step components
import { PersonalInfoStep } from './PatientFormSteps/PersonalInfoStep';
import { MedicalInfoStep } from './PatientFormSteps/MedicalInfoStep';
import { InsuranceInfoStep } from './PatientFormSteps/InsuranceInfoStep';
import { EmergencyContactStep } from './PatientFormSteps/EmergencyContactStep';
import { DocumentsStep } from './PatientFormSteps/DocumentsStep';

interface PatientFormProps {
  readonly patientId?: string;
  readonly mode: 'create' | 'edit' | 'view';
  readonly onSubmit?: (data: PatientFormData) => Promise<void>;
  readonly onCancel?: () => void;
  readonly initialData?: Partial<PatientFormData>;
}

interface FormStep {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType<any>;
  fields: (keyof PatientFormData)[];
}

// Helper function to get form title
const getFormTitle = (mode: 'create' | 'edit' | 'view'): string => {
  switch (mode) {
    case 'create':
      return 'Add New Patient';
    case 'edit':
      return 'Edit Patient';
    case 'view':
      return 'Patient Details';
    default:
      return 'Patient Form';
  }
};

// Helper function to get step button class with enhanced active styling
const getStepButtonClass = (
  index: number,
  currentStep: number,
  completedSteps: Set<number>,
  mode: 'create' | 'edit' | 'view'
): string => {
  const baseClass =
    'flex-1 min-w-0 text-center px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 border-2';

  if (index === currentStep) {
    return `${baseClass} bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 text-white border-blue-400 shadow-lg font-extrabold transform scale-[1.02]`;
  }

  if (completedSteps.has(index)) {
    return `${baseClass} bg-gradient-to-r from-green-100 via-green-50 to-green-100 text-green-800 border-green-300 hover:from-green-200 hover:to-green-100 font-bold shadow-sm`;
  }

  if (index < currentStep || mode === 'view') {
    return `${baseClass} bg-gradient-to-r from-neutral-100 via-neutral-50 to-neutral-100 text-neutral-700 border-neutral-300 hover:from-neutral-200 hover:to-neutral-100 font-semibold`;
  }

  return `${baseClass} bg-neutral-50 text-neutral-500 border-neutral-200 font-medium cursor-not-allowed`;
};

const FORM_STEPS: FormStep[] = [
  {
    id: 'personal',
    title: 'Personal Information',
    description: 'Basic patient demographics and contact information',
    component: PersonalInfoStep,
    fields: [
      'firstName',
      'lastName',
      'dateOfBirth',
      'email',
      'phone',
      'address'
    ]
  },
  {
    id: 'medical',
    title: 'Medical Information',
    description: 'Medical history, conditions, and current medications',
    component: MedicalInfoStep,
    fields: ['medicalInfo']
  },
  {
    id: 'insurance',
    title: 'Insurance Information',
    description: 'Insurance provider and policy details',
    component: InsuranceInfoStep,
    fields: ['insurance']
  },
  {
    id: 'emergency',
    title: 'Emergency Contact',
    description: 'Emergency contact person information',
    component: EmergencyContactStep,
    fields: ['emergencyContact']
  },
  {
    id: 'documents',
    title: 'Documents',
    description: 'Upload patient documents and files',
    component: DocumentsStep,
    fields: ['documents']
  }
];

export function PatientForm({
  patientId,
  mode = 'create',
  onSubmit,
  onCancel,
  initialData
}: PatientFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [isAutoSaving, setIsAutoSaving] = useState(false);

  // State management
  const { getFormDraft, saveFormDraft, clearFormDraft } = usePatientStore();

  // API mutations
  const createPatient = useCreatePatient();
  const updatePatient = useUpdatePatient();

  // Form setup with validation
  const methods = useForm<PatientFormData>({
    resolver: zodResolver(patientFormSchema),
    mode: 'onChange',
    defaultValues: initialData ||
      getFormDraft(patientId || 'new') || {
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        email: '',
        phone: '',
        address: {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: 'USA'
        },
        emergencyContact: {
          name: '',
          relationship: '',
          phone: '',
          email: ''
        },
        medicalInfo: {
          allergies: [],
          currentMedications: [],
          conditions: [],
          bloodType: 'O+',
          lastVisit: '',
          status: 'active'
        },
        insurance: {
          provider: '',
          policyNumber: '',
          groupNumber: '',
          effectiveDate: '',
          expirationDate: '',
          copay: 0,
          deductible: 0
        },
        documents: []
      }
  });

  const {
    watch,
    trigger,
    formState: { errors, isValid }
  } = methods;
  const formData = watch();

  // Auto-save functionality
  const autoSave = useCallback(async () => {
    if (mode === 'view') return;

    setIsAutoSaving(true);
    try {
      saveFormDraft(patientId || 'new', formData);
      // Simulate network delay for demo
      await new Promise((resolve) => setTimeout(resolve, 500));
    } finally {
      setIsAutoSaving(false);
    }
  }, [formData, mode, patientId, saveFormDraft]);

  // Auto-save every 30 seconds
  useEffect(() => {
    if (mode === 'view') return;

    const interval = setInterval(autoSave, 30000);
    return () => clearInterval(interval);
  }, [autoSave, mode]);

  // Validate current step
  const validateCurrentStep = async () => {
    const currentStepConfig = FORM_STEPS[currentStep];
    const fieldsToValidate = currentStepConfig.fields;

    const isStepValid = await trigger(fieldsToValidate as any);

    if (isStepValid) {
      setCompletedSteps((prev) => new Set([...prev, currentStep]));
    }

    return isStepValid;
  };

  // Navigation handlers
  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < FORM_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      await autoSave();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = async (stepIndex: number) => {
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
    }
  };

  // Form submission
  const handleSubmit = async (data: PatientFormData) => {
    try {
      if (mode === 'create') {
        await createPatient.mutateAsync(data);
      } else if (mode === 'edit' && patientId) {
        await updatePatient.mutateAsync({ id: patientId, updates: data });
      }

      // Clear draft on successful submission
      clearFormDraft(patientId || 'new');

      if (onSubmit) {
        await onSubmit(data);
      }
    } catch (error) {
      console.error('Failed to save patient:', error);
    }
  };

  const isLoading = createPatient.isPending || updatePatient.isPending;
  const currentStepConfig = FORM_STEPS[currentStep];
  const CurrentStepComponent = currentStepConfig.component;

  // Calculate progress
  const progress = ((currentStep + 1) / FORM_STEPS.length) * 100;

  return (
    <div className='max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-neutral-200'>
      {/* Header */}
      <div className='px-6 py-4 border-b border-neutral-200'>
        <div className='flex items-center justify-between'>
          <div>
            <h2 className='text-xl font-semibold text-neutral-900'>
              {getFormTitle(mode)}
            </h2>
            <p className='text-sm text-neutral-600 mt-1'>
              {currentStepConfig.description}
            </p>
          </div>

          {/* Auto-save indicator */}
          {isAutoSaving && (
            <div className='flex items-center text-sm text-neutral-600'>
              <LoadingSpinner size='sm' className='mr-2' />
              Auto-saving...
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className='mt-4'>
          <div className='flex items-center justify-between text-sm text-neutral-600 mb-2'>
            <span>
              Step {currentStep + 1} of {FORM_STEPS.length}
            </span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className='w-full bg-neutral-200 rounded-full h-2'>
            <div
              className='bg-primary-600 h-2 rounded-full transition-all duration-300'
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step navigation */}
        <div className='flex items-center justify-between mt-4 overflow-x-auto'>
          {FORM_STEPS.map((step, index) => (
            <button
              key={step.id}
              onClick={() => handleStepClick(index)}
              disabled={index > currentStep && mode !== 'view'}
              className={getStepButtonClass(
                index,
                currentStep,
                completedSteps,
                mode
              )}
            >
              <div className='flex items-center justify-center mb-1'>
                {completedSteps.has(index) ? (
                  <Check className='w-4 h-4' />
                ) : errors[step.fields[0] as keyof typeof errors] ? (
                  <AlertTriangle className='w-4 h-4' />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <div className='truncate'>{step.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Form content */}
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(handleSubmit)} className='p-6'>
          <CurrentStepComponent disabled={mode === 'view'} errors={errors} />

          {/* Form actions */}
          <div className='flex items-center justify-between mt-8 pt-6 border-t border-neutral-200'>
            <div className='flex items-center space-x-3'>
              {currentStep > 0 && (
                <Button
                  type='button'
                  variant='secondary'
                  onClick={handlePrevious}
                  disabled={isLoading}
                >
                  <ChevronLeft className='w-4 h-4 mr-2' />
                  Previous
                </Button>
              )}
            </div>

            <div className='flex items-center space-x-3'>
              {onCancel && (
                <Button
                  type='button'
                  variant='ghost'
                  onClick={onCancel}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
              )}

              {mode !== 'view' && (
                <Button
                  type='button'
                  variant='secondary'
                  onClick={autoSave}
                  disabled={isAutoSaving}
                >
                  <Save className='w-4 h-4 mr-2' />
                  Save Draft
                </Button>
              )}

              {currentStep < FORM_STEPS.length - 1 ? (
                <Button type='button' onClick={handleNext} disabled={isLoading}>
                  Next
                  <ChevronRight className='w-4 h-4 ml-2' />
                </Button>
              ) : (
                mode !== 'view' && (
                  <Button
                    type='submit'
                    disabled={isLoading || !isValid}
                    loading={isLoading}
                  >
                    {mode === 'create' ? 'Create Patient' : 'Update Patient'}
                  </Button>
                )
              )}
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
