/**
 * Button Component
 * Modern, accessible button with healthcare-specific variants
 */

import React from 'react';
import { Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';
import { type ComponentProps, type UrgencyLevel } from '../types';

const buttonVariants = cva(
  [
    // Base styles
    'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'active:scale-[0.98] transform',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-primary-600 text-white shadow-sm',
          'hover:bg-primary-700 hover:shadow-md',
          'active:bg-primary-800',
        ],
        secondary: [
          'bg-neutral-100 text-neutral-900 border border-neutral-200',
          'hover:bg-neutral-200 hover:border-neutral-300',
          'active:bg-neutral-300',
        ],
        success: [
          'bg-green-600 text-white shadow-sm',
          'hover:bg-green-700 hover:shadow-md',
          'active:bg-green-800',
        ],
        warning: [
          'bg-yellow-500 text-white shadow-sm',
          'hover:bg-yellow-600 hover:shadow-md',
          'active:bg-yellow-700',
        ],
        danger: [
          'bg-red-600 text-white shadow-sm',
          'hover:bg-red-700 hover:shadow-md',
          'active:bg-red-800',
        ],
        ghost: [
          'bg-transparent text-neutral-700',
          'hover:bg-neutral-100',
          'active:bg-neutral-200',
        ],
        outline: [
          'bg-transparent border border-neutral-300 text-neutral-700',
          'hover:bg-neutral-50 hover:border-neutral-400',
          'active:bg-neutral-100',
        ],
        link: [
          'bg-transparent text-primary-600 underline-offset-4',
          'hover:underline hover:text-primary-700',
          'active:text-primary-800',
        ],
      },
      size: {
        xs: 'h-7 px-2 text-xs',
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-6 text-base',
        xl: 'h-12 px-8 text-base',
        icon: 'h-10 w-10 p-0',
      },
      urgency: {
        normal: '',
        urgent: [
          'ring-2 ring-yellow-300/50 animate-pulse',
          'shadow-lg shadow-yellow-200/50',
        ],
        critical: [
          'ring-2 ring-red-300/50 animate-pulse',
          'shadow-lg shadow-red-200/50',
          'relative overflow-hidden',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:animate-shimmer',
        ],
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      urgency: 'normal',
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  urgency?: UrgencyLevel;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      urgency,
      fullWidth,
      loading = false,
      loadingText,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const showLeftIcon = leftIcon && !loading;
    const showRightIcon = rightIcon && !loading;
    const showLoadingIcon = loading;
    const buttonText = loading && loadingText ? loadingText : children;

    return (
      <button
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, urgency, fullWidth }),
          className
        )}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        {...props}
      >
        {/* Left icon or loading spinner */}
        {showLoadingIcon && (
          <Loader2 
            className="h-4 w-4 animate-spin" 
            aria-hidden="true"
          />
        )}
        {showLeftIcon && (
          <span className="flex-shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        
        {/* Button text */}
        {buttonText && (
          <span className={cn(
            'truncate',
            size === 'icon' && 'sr-only'
          )}>
            {buttonText}
          </span>
        )}
        
        {/* Right icon */}
        {showRightIcon && (
          <span className="flex-shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
