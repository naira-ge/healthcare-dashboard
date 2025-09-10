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
    // Enhanced base styles with darker text and better focus states
    'flex w-full rounded-lg border-2 bg-white px-4 py-3 text-sm font-semibold text-neutral-900 transition-all duration-200',
    'placeholder:text-neutral-400 placeholder:font-normal',
    'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:border-blue-500',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-50',
    'read-only:cursor-default read-only:bg-neutral-50 read-only:border-neutral-200',
    'hover:border-neutral-400 hover:shadow-sm'
  ],
  {
    variants: {
      state: {
        default: 'border-neutral-300 focus:border-blue-500 focus:ring-blue-100',
        error:
          'border-red-400 focus:ring-red-100 focus:border-red-500 bg-red-50/30',
        success:
          'border-green-400 focus:ring-green-100 focus:border-green-500 bg-green-50/30',
        warning:
          'border-yellow-400 focus:ring-yellow-100 focus:border-yellow-500 bg-yellow-50/30'
      },
      size: {
        sm: 'h-9 px-3 text-xs font-medium',
        md: 'h-11 px-4 text-sm font-semibold',
        lg: 'h-13 px-5 text-base font-semibold'
      }
    },
    defaultVariants: {
      state: 'default',
      size: 'md'
    }
  }
);

const labelVariants = cva(
  'block text-sm font-bold text-neutral-800 mb-2 tracking-wide',
  {
    variants: {
      required: {
        true: "after:content-['*'] after:ml-1 after:text-red-500 after:font-bold",
        false: ''
      },
      disabled: {
        true: 'text-neutral-400 font-medium',
        false: ''
      }
    },
    defaultVariants: {
      required: false,
      disabled: false
    }
  }
);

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
    const inputType = (() => {
      if (showPasswordToggle && type === 'password') {
        return showPassword ? 'text' : 'password';
      }
      return type;
    })();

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
            className='mt-2 text-sm font-semibold text-red-700 flex items-center gap-1.5'
            role='alert'
          >
            <AlertCircle className='w-4 h-4 flex-shrink-0' aria-hidden='true' />
            {error}
          </p>
        )}

        {/* Help text */}
        {helpText && !error && (
          <p id={helpId} className='mt-2 text-sm font-medium text-neutral-600'>
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };
