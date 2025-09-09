/**
 * Personal Information Step
 * First step of patient form wizard - basic demographics and contact info
 */

'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { PatientFormData } from '@/lib/validations';
import { Input } from '@/design-system/components/forms/Input';
import { FormField } from '@/components/ui/FormField';

interface PersonalInfoStepProps {
  readonly disabled?: boolean;
}

export function PersonalInfoStep({ disabled = false }: PersonalInfoStepProps) {
  const {
    register,
    formState: { errors }
  } = useFormContext<PatientFormData>();

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-medium text-neutral-900 mb-4'>
          Personal Information
        </h3>
        <p className='text-sm text-neutral-600 mb-6'>
          Enter the patient's basic personal and contact information.
        </p>
      </div>

      {/* Name fields */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='First Name'
          required
          error={errors.firstName?.message}
        >
          <Input
            {...register('firstName')}
            disabled={disabled}
            placeholder='Enter first name'
          />
        </FormField>

        <FormField label='Last Name' required error={errors.lastName?.message}>
          <Input
            {...register('lastName')}
            disabled={disabled}
            placeholder='Enter last name'
          />
        </FormField>
      </div>

      {/* Contact fields */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='Date of Birth'
          required
          error={errors.dateOfBirth?.message}
        >
          <Input type='date' {...register('dateOfBirth')} disabled={disabled} />
        </FormField>

        <FormField label='Phone Number' required error={errors.phone?.message}>
          <Input
            type='tel'
            {...register('phone')}
            disabled={disabled}
            placeholder='+1 (555) 123-4567'
          />
        </FormField>
      </div>

      <FormField label='Email Address' required error={errors.email?.message}>
        <Input
          type='email'
          {...register('email')}
          disabled={disabled}
          placeholder='patient@example.com'
        />
      </FormField>

      {/* Address fields */}
      <div>
        <h4 className='text-base font-medium text-neutral-900 mb-4'>
          Address Information
        </h4>

        <div className='space-y-4'>
          <FormField
            label='Street Address'
            required
            error={errors.address?.street?.message}
          >
            <Input
              {...register('address.street')}
              disabled={disabled}
              placeholder='123 Main Street'
            />
          </FormField>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <FormField
              label='City'
              required
              error={errors.address?.city?.message}
            >
              <Input
                {...register('address.city')}
                disabled={disabled}
                placeholder='New York'
              />
            </FormField>

            <FormField
              label='State'
              required
              error={errors.address?.state?.message}
            >
              <Input
                {...register('address.state')}
                disabled={disabled}
                placeholder='NY'
              />
            </FormField>

            <FormField
              label='ZIP Code'
              required
              error={errors.address?.zipCode?.message}
            >
              <Input
                {...register('address.zipCode')}
                disabled={disabled}
                placeholder='10001'
              />
            </FormField>
          </div>

          <FormField
            label='Country'
            required
            error={errors.address?.country?.message}
          >
            <Input
              {...register('address.country')}
              disabled={disabled}
              placeholder='United States'
            />
          </FormField>
        </div>
      </div>
    </div>
  );
}
