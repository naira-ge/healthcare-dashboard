/**
 * Insurance Information Step
 * Insurance provider and policy details
 */

'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { PatientFormData } from '@/lib/validations';
import { Input } from '@/design-system/components/forms/Input';
import { FormField } from '@/components/ui/FormField';

interface InsuranceInfoStepProps {
  readonly disabled?: boolean;
}

export function InsuranceInfoStep({
  disabled = false
}: InsuranceInfoStepProps) {
  const {
    register,
    formState: { errors }
  } = useFormContext<PatientFormData>();

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-medium text-neutral-900 mb-4'>
          Insurance Information
        </h3>
        <p className='text-sm text-neutral-600 mb-6'>
          Enter the patient's insurance provider and policy details.
        </p>
      </div>

      {/* Insurance Provider */}
      <FormField
        label='Insurance Provider'
        required
        error={errors.insurance?.provider?.message}
        helpText='Name of the insurance company (e.g., Blue Cross Blue Shield, Aetna)'
      >
        <Input
          {...register('insurance.provider')}
          disabled={disabled}
          placeholder='Enter insurance provider name'
        />
      </FormField>

      {/* Policy Information */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='Policy Number'
          required
          error={errors.insurance?.policyNumber?.message}
        >
          <Input
            {...register('insurance.policyNumber')}
            disabled={disabled}
            placeholder='Enter policy number'
          />
        </FormField>

        <FormField
          label='Group Number'
          error={errors.insurance?.groupNumber?.message}
          helpText='Optional group number if applicable'
        >
          <Input
            {...register('insurance.groupNumber')}
            disabled={disabled}
            placeholder='Enter group number'
          />
        </FormField>
      </div>

      {/* Effective Dates */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='Effective Date'
          required
          error={errors.insurance?.effectiveDate?.message}
        >
          <Input
            type='date'
            {...register('insurance.effectiveDate')}
            disabled={disabled}
          />
        </FormField>

        <FormField
          label='Expiration Date'
          error={errors.insurance?.expirationDate?.message}
          helpText='Leave empty if no expiration date'
        >
          <Input
            type='date'
            {...register('insurance.expirationDate')}
            disabled={disabled}
          />
        </FormField>
      </div>

      {/* Financial Information */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormField
          label='Copay Amount'
          required
          error={errors.insurance?.copay?.message}
          helpText='Copay amount in USD'
        >
          <div className='relative'>
            <span className='absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-600'>
              $
            </span>
            <Input
              type='number'
              step='0.01'
              min='0'
              {...register('insurance.copay', { valueAsNumber: true })}
              disabled={disabled}
              placeholder='0.00'
              className='pl-8'
            />
          </div>
        </FormField>

        <FormField
          label='Deductible Amount'
          required
          error={errors.insurance?.deductible?.message}
          helpText='Annual deductible amount in USD'
        >
          <div className='relative'>
            <span className='absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-600'>
              $
            </span>
            <Input
              type='number'
              step='0.01'
              min='0'
              {...register('insurance.deductible', { valueAsNumber: true })}
              disabled={disabled}
              placeholder='0.00'
              className='pl-8'
            />
          </div>
        </FormField>
      </div>

      {/* Additional Information */}
      <div className='bg-neutral-50 border border-neutral-200 rounded-lg p-4'>
        <h4 className='text-sm font-medium text-neutral-900 mb-2'>
          Important Notes
        </h4>
        <ul className='text-sm text-neutral-600 space-y-1'>
          <li>• Ensure all insurance information is current and accurate</li>
          <li>• Verify policy status before patient visits</li>
          <li>• Keep a copy of the insurance card on file</li>
          <li>• Update information when policy changes occur</li>
        </ul>
      </div>
    </div>
  );
}
