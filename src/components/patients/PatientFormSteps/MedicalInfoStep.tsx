/**
 * Medical Information Step
 * Medical history, conditions, allergies, and current medications
 */

'use client';

import React, { useState } from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { PatientFormData } from '@/lib/validations';
import { Input } from '@/design-system/components/forms/Input';
import { Button } from '@/design-system/components/forms/Button';
import { FormField } from '@/components/ui/FormField';
import { Badge } from '@/design-system/components/data-display/Badge';
import { Plus, X } from 'lucide-react';

interface MedicalInfoStepProps {
  readonly disabled?: boolean;
}

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
const PATIENT_STATUS = ['active', 'inactive', 'critical'] as const;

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

  const handleRemoveAllergy = (index: number) => {
    setAllergies((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveCondition = (index: number) => {
    setConditions((prev) => prev.filter((_, i) => i !== index));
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
          <select
            {...register('medicalInfo.bloodType')}
            disabled={disabled}
            className='w-full px-4 py-3 border-2 border-neutral-200 rounded-xl text-sm font-bold text-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-neutral-50 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50'
          >
            <option value='' className='font-bold text-neutral-500 bg-neutral-50 py-2'>Select blood type</option>
            {BLOOD_TYPES.map((type) => (
              <option key={type} value={type} className='font-bold text-neutral-800 bg-white py-2'>
                {type}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label='Patient Status'
          required
          error={errors.medicalInfo?.status?.message}
        >
          <select
            {...register('medicalInfo.status')}
            disabled={disabled}
            className='w-full px-4 py-3 border-2 border-neutral-200 rounded-xl text-sm font-bold text-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white hover:bg-neutral-50 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50'
          >
            {PATIENT_STATUS.map((status) => (
              <option key={status} value={status} className='font-bold text-neutral-800 bg-white py-2'>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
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
                {allergies.map((allergy, index) => (
                  <Badge
                    key={index}
                    variant='secondary'
                    className='flex items-center gap-1'
                  >
                    {allergy}
                    {!disabled && (
                      <button
                        type='button'
                        onClick={() => handleRemoveAllergy(index)}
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
                {conditions.map((condition, index) => (
                  <Badge
                    key={index}
                    variant='secondary'
                    className='flex items-center gap-1'
                  >
                    {condition}
                    {!disabled && (
                      <button
                        type='button'
                        onClick={() => handleRemoveCondition(index)}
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
