/**
 * Design System FormField Component
 * Enhanced reusable form field wrapper with comprehensive features
 * Following DDD principles and healthcare UI standards
 */

'use client';

import React from 'react';
import { cn } from '@/design-system/components/utils';

export interface FormFieldProps {
  readonly label: string;
  readonly required?: boolean;
  readonly error?: string;
  readonly helpText?: string;
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly labelClassName?: string;
  readonly variant?: 'default' | 'healthcare' | 'inline';
  readonly size?: 'sm' | 'md' | 'lg';
  readonly disabled?: boolean;
  readonly tooltip?: string;
}

export function FormField({
  label,
  required = false,
  error,
  helpText,
  children,
  className,
  labelClassName,
  variant = 'default',
  size = 'md',
  disabled = false,
  tooltip
}: FormFieldProps) {
  const containerClasses = {
    default: 'space-y-2',
    healthcare: 'space-y-3',
    inline: 'flex items-center space-x-4 space-y-0'
  };

  const labelClasses = {
    default: 'block text-sm font-bold text-neutral-800 tracking-wide',
    healthcare: 'block text-sm font-bold text-neutral-800 tracking-wide mb-2',
    inline: 'text-sm font-bold text-neutral-800 tracking-wide min-w-[120px]'
  };

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className={cn(containerClasses[variant], className)}>
      {/* Label with optional tooltip */}
      <div className='flex items-center justify-between'>
        <label
          className={cn(
            labelClasses[variant],
            sizeClasses[size],
            disabled && 'opacity-50',
            labelClassName
          )}
        >
          {label}
          {required && (
            <span
              className='text-red-500 ml-1 font-extrabold'
              aria-label='required'
              title='This field is required'
            >
              *
            </span>
          )}
        </label>

        {tooltip && (
          <div className='group relative'>
            <button
              type='button'
              className='w-4 h-4 rounded-full bg-neutral-200 text-neutral-600 hover:bg-neutral-300 flex items-center justify-center text-xs font-bold transition-colors'
              aria-label='Help'
            >
              ?
            </button>
            <div className='absolute right-0 top-6 w-64 p-2 bg-neutral-900 text-white text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 pointer-events-none'>
              {tooltip}
              <div className='absolute -top-1 right-2 w-2 h-2 bg-neutral-900 transform rotate-45'></div>
            </div>
          </div>
        )}
      </div>

      {/* Input/Control Container */}
      <div className={cn('relative', variant === 'inline' && 'flex-1')}>
        {children}
      </div>

      {/* Error Message */}
      {error && (
        <div className='flex items-start space-x-2'>
          <div className='w-4 h-4 mt-0.5 flex-shrink-0'>
            <svg
              className='w-4 h-4 text-red-500'
              fill='currentColor'
              viewBox='0 0 20 20'
              aria-hidden='true'
            >
              <path
                fillRule='evenodd'
                d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                clipRule='evenodd'
              />
            </svg>
          </div>
          <p
            className={cn('font-semibold text-red-600', sizeClasses[size])}
            role='alert'
            aria-live='polite'
          >
            {error}
          </p>
        </div>
      )}

      {/* Help Text */}
      {helpText && !error && (
        <div className='flex items-start space-x-2'>
          <div className='w-4 h-4 mt-0.5 flex-shrink-0'>
            <svg
              className='w-4 h-4 text-blue-500'
              fill='currentColor'
              viewBox='0 0 20 20'
              aria-hidden='true'
            >
              <path
                fillRule='evenodd'
                d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5v2.625c0 .414.336.75.75.75h.75a.75.75 0 000-1.5V10.5a.75.75 0 00-.75-.75H9z'
                clipRule='evenodd'
              />
            </svg>
          </div>
          <p className={cn('font-medium text-neutral-600', sizeClasses[size])}>
            {helpText}
          </p>
        </div>
      )}
    </div>
  );
}
