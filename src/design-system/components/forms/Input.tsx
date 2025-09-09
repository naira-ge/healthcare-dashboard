/**
 * Input Component
 * Modern, accessible input with validation states and healthcare-specific features
 */

import React from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';
import { type ComponentProps } from '../types';

const inputVariants = cva(
  [
    // Base styles
    'flex w-full rounded-md border bg-white px-3 py-2 text-sm transition-all duration-200',
    'placeholder:text-neutral-500',
    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-50',
    'read-only:cursor-default read-only:bg-neutral-50'
  ],
  {
    variants: {
      state: {
        default: 'border-neutral-300 hover:border-neutral-400',
        error: 'border-red-300 focus:ring-red-500',
        success: 'border-green-300 focus:ring-green-500',
        warning: 'border-yellow-300 focus:ring-yellow-500'
      },
      size: {
        sm: 'h-8 px-2 text-xs',
        md: 'h-10 px-3 text-sm',
        lg: 'h-12 px-4 text-base'
      }
    },
    defaultVariants: {
      state: 'default',
      size: 'md'
    }
  }
);

const labelVariants = cva('block text-sm font-medium text-neutral-700 mb-1.5', {
  variants: {
    required: {
      true: "after:content-['*'] after:ml-1 after:text-red-500",
      false: ''
    },
    disabled: {
      true: 'text-neutral-400',
      false: ''
    }
  },
  defaultVariants: {
    required: false,
    disabled: false
  }
});

export interface InputProps
  extends Omit<ComponentProps<'input'>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  helpText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showPasswordToggle?: boolean;
  required?: boolean;
  state?: 'default' | 'error' | 'success' | 'warning';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      helpText,
      leftIcon,
      rightIcon,
      showPasswordToggle = false,
      required = false,
      disabled = false,
      readOnly = false,
      state: propState,
      size,
      id: propId,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [isFocused, setIsFocused] = React.useState(false);
    const reactId = React.useId();
    const id = propId || `input-${reactId}`;
    const errorId = `${id}-error`;
    const helpId = `${id}-help`;

    // Determine input state based on error prop
    const state = propState || (error ? 'error' : 'default');

    // Determine input type based on password visibility
    const inputType =
      showPasswordToggle && type === 'password'
        ? showPassword
          ? 'text'
          : 'password'
        : type;

    // Determine which icon to show on the right
    const getRightIcon = () => {
      if (showPasswordToggle && type === 'password') {
        return (
          <button
            type='button'
            className='flex items-center justify-center w-5 h-5 text-neutral-400 hover:text-neutral-600 transition-colors'
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className='w-4 h-4' />
            ) : (
              <Eye className='w-4 h-4' />
            )}
          </button>
        );
      }
      return rightIcon;
    };

    const hasLeftIcon = !!leftIcon;
    const hasRightIcon = !!(getRightIcon() || error);

    // Build aria-describedby
    const describedBy =
      [error ? errorId : null, helpText ? helpId : null, ariaDescribedBy]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className='w-full'>
        {/* Label */}
        {label && (
          <label
            htmlFor={id}
            className={cn(labelVariants({ required, disabled }))}
          >
            {label}
          </label>
        )}

        {/* Input container */}
        <div className='relative'>
          {/* Left icon */}
          {hasLeftIcon && (
            <div className='absolute left-3 top-1/2 -translate-y-1/2 flex items-center pointer-events-none'>
              <span className='text-neutral-400' aria-hidden='true'>
                {leftIcon}
              </span>
            </div>
          )}

          {/* Input field */}
          <input
            ref={ref}
            type={inputType}
            id={id}
            className={cn(
              inputVariants({ state, size }),
              hasLeftIcon && 'pl-10',
              hasRightIcon && 'pr-10',
              isFocused && 'ring-2',
              className
            )}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />

          {/* Right icon or error icon */}
          {hasRightIcon && (
            <div className='absolute right-3 top-1/2 -translate-y-1/2 flex items-center'>
              {error ? (
                <AlertCircle
                  className='w-4 h-4 text-red-500'
                  aria-hidden='true'
                />
              ) : (
                <span className='text-neutral-400' aria-hidden='true'>
                  {getRightIcon()}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Error message */}
        {error && (
          <p
            id={errorId}
            className='mt-1.5 text-sm text-red-600 flex items-center gap-1'
            role='alert'
          >
            <AlertCircle className='w-3 h-3 flex-shrink-0' aria-hidden='true' />
            {error}
          </p>
        )}

        {/* Help text */}
        {helpText && !error && (
          <p id={helpId} className='mt-1.5 text-sm text-neutral-500'>
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };
