/**
 * Design System Select Component
 * Reusable, accessible select component following healthcare UI standards
 * Part of the Domain-Driven Design system
 */

'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/design-system/components/utils';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
  readonly color?:
    | 'default'
    | 'green'
    | 'blue'
    | 'red'
    | 'purple'
    | 'orange'
    | 'emerald';
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  readonly options: SelectOption[];
  readonly placeholder?: string;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly variant?: 'default' | 'healthcare' | 'form';
  readonly error?: boolean;
  readonly helperText?: string;
  readonly label?: string;
  readonly required?: boolean;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      options,
      placeholder,
      size = 'md',
      variant = 'default',
      error = false,
      helperText,
      label,
      required = false,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'transition-all duration-200 cursor-pointer rounded-xl font-bold',
      'focus:outline-none focus:ring-2 focus:ring-offset-0',
      'border-2 bg-white hover:bg-neutral-50',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white',
      'appearance-none bg-no-repeat bg-right bg-[length:16px] pr-10',
      "bg-[url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e\")]"
    ];

    // Size variants
    const sizeClasses = {
      sm: 'px-3 py-2 text-xs min-w-[100px]',
      md: 'px-4 py-3 text-sm min-w-[120px]',
      lg: 'px-5 py-4 text-base min-w-[140px]'
    };

    // Variant-specific styling
    const variantClasses = {
      default: error
        ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
        : 'border-neutral-200 focus:border-blue-500 focus:ring-blue-500',
      healthcare: error
        ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
        : 'border-neutral-200 focus:border-indigo-500 focus:ring-indigo-500',
      form: error
        ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
        : 'border-neutral-200 focus:border-purple-500 focus:ring-purple-500'
    };

    const selectClasses = cn(
      baseClasses,
      sizeClasses[size],
      variantClasses[variant],
      'text-neutral-800 shadow-sm hover:shadow-md',
      className
    );

    const getOptionClasses = (option: SelectOption) => {
      const colorClasses = {
        default: 'text-neutral-800 bg-white',
        green: 'text-green-700 bg-green-50',
        blue: 'text-blue-700 bg-blue-50',
        red: 'text-red-700 bg-red-50',
        purple: 'text-purple-700 bg-purple-50',
        orange: 'text-orange-700 bg-orange-50',
        emerald: 'text-emerald-700 bg-emerald-50'
      };

      return cn('font-bold py-2', colorClasses[option.color || 'default']);
    };

    return (
      <div className='space-y-2'>
        {label && (
          <label className='block text-sm font-bold text-neutral-800 tracking-wide'>
            {label}
            {required && (
              <span className='text-red-500 ml-1' aria-label='required'>
                *
              </span>
            )}
          </label>
        )}

        <div className='relative'>
          <select
            ref={ref}
            className={selectClasses}
            disabled={disabled}
            aria-invalid={error}
            aria-describedby={helperText ? `${props.id}-helper` : undefined}
            {...props}
          >
            {placeholder && (
              <option
                value=''
                className='font-bold text-neutral-500 bg-neutral-50 py-2'
              >
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className={getOptionClasses(option)}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {helperText && (
          <p
            id={props.id ? `${props.id}-helper` : undefined}
            className={cn(
              'text-xs font-medium',
              error ? 'text-red-600' : 'text-neutral-500'
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export { Select };
