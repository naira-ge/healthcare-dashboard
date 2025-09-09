/**
 * FormField Component
 * Reusable form field wrapper with label, error handling, and help text
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  readonly label: string;
  readonly required?: boolean;
  readonly error?: string;
  readonly helpText?: string;
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function FormField({
  label,
  required = false,
  error,
  helpText,
  children,
  className
}: FormFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {/* Label */}
      <label className='block text-sm font-medium text-neutral-900'>
        {label}
        {required && (
          <span className='text-red-500 ml-1' aria-label='required'>
            *
          </span>
        )}
      </label>

      {/* Input/Control */}
      <div className='relative'>{children}</div>

      {/* Error Message */}
      {error && (
        <p className='text-sm text-red-600' role='alert'>
          {error}
        </p>
      )}

      {/* Help Text */}
      {helpText && !error && (
        <p className='text-sm text-neutral-500'>{helpText}</p>
      )}
    </div>
  );
}
