/**
 * Medical Information Step
 * Medical history, conditions, allergies, and current medications
 */

'use client';

import React, { useState } from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { PatientFormData } from '@/lib/validations';
import { Input } from '@/design-system/components/forms/Input';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { Button } from '@/design-system/components/forms/Button';
import { FormField } from '@/components/ui/FormField';
import { Badge } from '@/design-system/components/data-display/Badge';
import { Plus, X } from 'lucide-react';

interface MedicalInfoStepProps {
  readonly disabled?: boolean;
}

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
const PATIENT_STATUS = ['active', 'inactive', 'critical'] as const;

// Options for EnhancedSelect
const bloodTypeOptions = [
  { value: '', label: 'Select blood type', color: 'default' as const },
  ...BLOOD_TYPES.map((type) => ({
    value: type,
    label: type,
    color: 'default' as const
  }))
];

const patientStatusOptions = PATIENT_STATUS.map((status) => {
  const getStatusColor = (status: string): 'green' | 'red' | 'default' => {
    if (status === 'active') return 'green';
    if (status === 'critical') return 'red';
    return 'default';
  };

  return {
    value: status,
    label: status.charAt(0).toUpperCase() + status.slice(1),
    color: getStatusColor(status)
  };
});

export function MedicalInfoStep({ disabled = false }: MedicalInfoStepProps) {
  const {
    register,
    control,
    formState: { errors }
  } = useFormContext<PatientFormData>();

  // Local state for dynamic lists (since react-hook-form useFieldArray doesn't work well with string arrays)
  const [allergies, setAllergies] = useState<string[]>([]);
  const [conditions, setConditions] = useState<string[]>([]);

  const {
    fields: medications,
    append: addMedication,
    remove: removeMedication
  } = useFieldArray({
    control,
    name: 'medicalInfo.currentMedications'
  });

  // Local state for new items
  const [newAllergy, setNewAllergy] = useState('');
  const [newCondition, setNewCondition] = useState('');

  // Handlers for adding items
  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setAllergies((prev) => [...prev, newAllergy.trim()]);
      setNewAllergy('');
    }
  };

  const handleAddCondition = () => {
    if (newCondition.trim()) {
      setConditions((prev) => [...prev, newCondition.trim()]);
      setNewCondition('');
    }
  };

  const handleRemoveAllergy = (allergy: string) => {
    setAllergies((prev) => prev.filter((item) => item !== allergy));
  };

  const handleRemoveCondition = (condition: string) => {
    setConditions((prev) => prev.filter((item) => item !== condition));
  };

  const handleAddMedication = () => {
    addMedication({
      id: `med-${Date.now()}`,
      name: '',
      dosage: '',
      frequency: '',
      prescribedBy: '',
      startDate: '',
      endDate: '',
      isActive: true
    });
  };

  return (
    <div className='space-y-8'>
      <div>
        <h3 className='text-lg font-medium text-neutral-900 mb-4'>
          Medical Information
        </h3>
        <p className='text-sm text-neutral-600 mb-6'>
          Enter the patient's medical history, current conditions, and
          medications.
        </p>
      </div>

      {/* Basic Medical Info */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='Blood Type'
          required
          error={errors.medicalInfo?.bloodType?.message}
        >
          <EnhancedSelect
            value={bloodTypeOptions.find(option => option.value === watch('medicalInfo.bloodType')) || null}
            onChange={(selectedOption) => {
              if (selectedOption && !Array.isArray(selectedOption)) {
                setValue('medicalInfo.bloodType', selectedOption.value);
              }
            }}
            options={bloodTypeOptions}
            placeholder='Select blood type'
            variant='default'
            size='md'
            isSearchable={false}
            isClearable={false}
            className='w-full'
          />
        </FormField>

        <FormField
          label='Patient Status'
          required
          error={errors.medicalInfo?.status?.message}
        >
          <Select
            {...register('medicalInfo.status')}
            disabled={disabled}
            options={PATIENT_STATUS.map((status) => {
              const getStatusColor = (
                status: string
              ): 'green' | 'red' | 'default' => {
                if (status === 'active') return 'green';
                if (status === 'critical') return 'red';
                return 'default';
              };

              return {
                value: status,
                label: status.charAt(0).toUpperCase() + status.slice(1),
                color: getStatusColor(status)
              };
            })}
            variant='healthcare'
            size='md'
            className='w-full'
          />
        </FormField>
      </div>

      <FormField
        label='Last Visit Date'
        error={errors.medicalInfo?.lastVisit?.message}
      >
        <Input
          type='date'
          {...register('medicalInfo.lastVisit')}
          disabled={disabled}
        />
      </FormField>

      {/* Allergies */}
      <div>
        <FormField
          label='Allergies'
          error={errors.medicalInfo?.allergies?.message}
        >
          <div className='space-y-3'>
            {/* Add new allergy */}
            <div className='flex gap-2'>
              <Input
                value={newAllergy}
                onChange={(e) => setNewAllergy(e.target.value)}
                placeholder='Enter allergy (e.g., Penicillin, Peanuts)'
                disabled={disabled}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddAllergy();
                  }
                }}
              />
              <Button
                type='button'
                onClick={handleAddAllergy}
                disabled={disabled || !newAllergy.trim()}
                size='sm'
              >
                <Plus className='w-4 h-4' />
              </Button>
            </div>

            {/* Display allergies */}
            {allergies.length > 0 && (
              <div className='flex flex-wrap gap-2'>
                {allergies.map((allergy) => (
                  <Badge
                    key={allergy}
                    variant='secondary'
                    className='flex items-center gap-1'
                  >
                    {allergy}
                    {!disabled && (
                      <button
                        type='button'
                        onClick={() => handleRemoveAllergy(allergy)}
                        className='ml-1 hover:text-red-600'
                      >
                        <X className='w-3 h-3' />
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </FormField>
      </div>

      {/* Medical Conditions */}
      <div>
        <FormField
          label='Medical Conditions'
          error={errors.medicalInfo?.conditions?.message}
        >
          <div className='space-y-3'>
            {/* Add new condition */}
            <div className='flex gap-2'>
              <Input
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                placeholder='Enter medical condition (e.g., Diabetes, Hypertension)'
                disabled={disabled}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCondition();
                  }
                }}
              />
              <Button
                type='button'
                onClick={handleAddCondition}
                disabled={disabled || !newCondition.trim()}
                size='sm'
              >
                <Plus className='w-4 h-4' />
              </Button>
            </div>

            {/* Display conditions */}
            {conditions.length > 0 && (
              <div className='flex flex-wrap gap-2'>
                {conditions.map((condition) => (
                  <Badge
                    key={condition}
                    variant='secondary'
                    className='flex items-center gap-1'
                  >
                    {condition}
                    {!disabled && (
                      <button
                        type='button'
                        onClick={() => handleRemoveCondition(condition)}
                        className='ml-1 hover:text-red-600'
                      >
                        <X className='w-3 h-3' />
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </FormField>
      </div>

      {/* Current Medications */}
      <div>
        <div className='flex items-center justify-between mb-4'>
          <h4 className='text-base font-medium text-neutral-900'>
            Current Medications
          </h4>
          {!disabled && (
            <Button
              type='button'
              variant='secondary'
              size='sm'
              onClick={handleAddMedication}
            >
              <Plus className='w-4 h-4 mr-2' />
              Add Medication
            </Button>
          )}
        </div>

        <div className='space-y-4'>
          {medications.map((medication, index) => (
            <div
              key={medication.id}
              className='border border-neutral-200 rounded-lg p-4'
            >
              <div className='flex items-center justify-between mb-4'>
                <h5 className='font-medium text-neutral-900'>
                  Medication #{index + 1}
                </h5>
                {!disabled && (
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => removeMedication(index)}
                    className='text-red-600 hover:text-red-700'
                  >
                    <X className='w-4 h-4' />
                  </Button>
                )}
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <FormField
                  label='Medication Name'
                  required
                  error={
                    errors.medicalInfo?.currentMedications?.[index]?.name
                      ?.message
                  }
                >
                  <Input
                    {...register(
                      `medicalInfo.currentMedications.${index}.name`
                    )}
                    disabled={disabled}
                    placeholder='e.g., Lisinopril'
                  />
                </FormField>

                <FormField
                  label='Dosage'
                  required
                  error={
                    errors.medicalInfo?.currentMedications?.[index]?.dosage
                      ?.message
                  }
                >
                  <Input
                    {...register(
                      `medicalInfo.currentMedications.${index}.dosage`
                    )}
                    disabled={disabled}
                    placeholder='e.g., 10mg'
                  />
                </FormField>

                <FormField
                  label='Frequency'
                  required
                  error={
                    errors.medicalInfo?.currentMedications?.[index]?.frequency
                      ?.message
                  }
                >
                  <Input
                    {...register(
                      `medicalInfo.currentMedications.${index}.frequency`
                    )}
                    disabled={disabled}
                    placeholder='e.g., Once daily'
                  />
                </FormField>

                <FormField
                  label='Prescribed By'
                  required
                  error={
                    errors.medicalInfo?.currentMedications?.[index]
                      ?.prescribedBy?.message
                  }
                >
                  <Input
                    {...register(
                      `medicalInfo.currentMedications.${index}.prescribedBy`
                    )}
                    disabled={disabled}
                    placeholder='Dr. Smith'
                  />
                </FormField>

                <FormField
                  label='Start Date'
                  required
                  error={
                    errors.medicalInfo?.currentMedications?.[index]?.startDate
                      ?.message
                  }
                >
                  <Input
                    type='date'
                    {...register(
                      `medicalInfo.currentMedications.${index}.startDate`
                    )}
                    disabled={disabled}
                  />
                </FormField>

                <FormField
                  label='End Date (Optional)'
                  error={
                    errors.medicalInfo?.currentMedications?.[index]?.endDate
                      ?.message
                  }
                >
                  <Input
                    type='date'
                    {...register(
                      `medicalInfo.currentMedications.${index}.endDate`
                    )}
                    disabled={disabled}
                  />
                </FormField>
              </div>

              <div className='mt-4'>
                <label className='flex items-center'>
                  <input
                    type='checkbox'
                    {...register(
                      `medicalInfo.currentMedications.${index}.isActive`
                    )}
                    disabled={disabled}
                    className='mr-2'
                  />
                  <span className='text-sm text-neutral-700'>
                    Currently active
                  </span>
                </label>
              </div>
            </div>
          ))}

          {medications.length === 0 && (
            <div className='text-center py-8 text-neutral-500'>
              No medications added yet. Click "Add Medication" to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
