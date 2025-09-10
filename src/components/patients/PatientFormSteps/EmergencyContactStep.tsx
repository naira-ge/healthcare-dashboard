/**
 * Emergency Contact Step
 * Emergency contact person information
 */

'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { PatientFormData } from '@/lib/validations';
import { Input } from '@/design-system/components/forms/Input';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { FormField } from '@/components/ui/FormField';

interface EmergencyContactStepProps {
  readonly disabled?: boolean;
}

const RELATIONSHIPS = [
  'Spouse',
  'Partner',
  'Parent',
  'Child',
  'Sibling',
  'Grandparent',
  'Grandchild',
  'Friend',
  'Guardian',
  'Other'
];

// Options for EnhancedSelect
const relationshipOptions = [
  { value: '', label: 'Select relationship', color: 'default' as const },
  ...RELATIONSHIPS.map((relationship) => ({
    value: relationship,
    label: relationship,
    color: 'default' as const
  }))
];

export function EmergencyContactStep({
  disabled = false
}: EmergencyContactStepProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors }
  } = useFormContext<PatientFormData>();

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-medium text-neutral-900 mb-4'>
          Emergency Contact
        </h3>
        <p className='text-sm text-neutral-600 mb-6'>
          Provide information for the person to contact in case of emergency.
        </p>
      </div>

      {/* Contact Name */}
      <FormField
        label='Emergency Contact Name'
        required
        error={errors.emergencyContact?.name?.message}
      >
        <Input
          {...register('emergencyContact.name')}
          disabled={disabled}
          placeholder='Enter full name'
        />
      </FormField>

      {/* Relationship and Phone */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='Relationship to Patient'
          required
          error={errors.emergencyContact?.relationship?.message}
        >
          <EnhancedSelect
            value={
              relationshipOptions.find(
                (option) =>
                  option.value === watch('emergencyContact.relationship')
              ) || null
            }
            onChange={(selectedOption) => {
              if (selectedOption && !Array.isArray(selectedOption)) {
                setValue('emergencyContact.relationship', selectedOption.value);
              }
            }}
            options={relationshipOptions}
            placeholder='Select relationship'
            variant='default'
            size='md'
            isSearchable={false}
            isClearable={false}
            className='w-full'
          />
        </FormField>

        <FormField
          label='Phone Number'
          required
          error={errors.emergencyContact?.phone?.message}
        >
          <Input
            type='tel'
            {...register('emergencyContact.phone')}
            disabled={disabled}
            placeholder='+1 (555) 123-4567'
          />
        </FormField>
      </div>

      {/* Email (Optional) */}
      <FormField
        label='Email Address'
        error={errors.emergencyContact?.email?.message}
        helpText='Optional - Email address for emergency contact'
      >
        <Input
          type='email'
          {...register('emergencyContact.email')}
          disabled={disabled}
          placeholder='contact@example.com'
        />
      </FormField>

      {/* Emergency Contact Guidelines */}
      <div className='bg-amber-50 border border-amber-200 rounded-lg p-4'>
        <h4 className='text-sm font-medium text-amber-900 mb-2'>
          Emergency Contact Guidelines
        </h4>
        <ul className='text-sm text-amber-800 space-y-1'>
          <li>
            • Choose someone who is readily available and can be reached quickly
          </li>
          <li>
            • Ensure the contact person knows they are listed as an emergency
            contact
          </li>
          <li>• Provide accurate and up-to-date contact information</li>
          <li>
            • Consider listing a backup contact if the primary contact travels
            frequently
          </li>
          <li>• Update this information whenever contact details change</li>
        </ul>
      </div>

      {/* HIPAA Authorization Note */}
      <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
        <h4 className='text-sm font-medium text-blue-900 mb-2'>
          HIPAA Privacy Notice
        </h4>
        <p className='text-sm text-blue-800'>
          By providing emergency contact information, the patient authorizes the
          release of necessary medical information to this contact person in
          case of emergency or when the patient is unable to make decisions.
          This authorization is limited to emergency situations and essential
          medical communication.
        </p>
      </div>
    </div>
  );
}
