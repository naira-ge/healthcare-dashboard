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
    // Enhanced base styles with bolder typography
    'inline-flex items-center justify-center gap-2 rounded-lg font-bold tracking-wide transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'active:scale-[0.98] transform hover:scale-[1.02]',
    'shadow-sm hover:shadow-md transition-shadow'
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 text-white font-extrabold shadow-lg',
          'hover:from-blue-700 hover:via-blue-800 hover:to-blue-700 hover:shadow-xl',
          'active:from-blue-800 active:via-blue-900 active:to-blue-800',
          'border border-blue-500/20'
        ],
        secondary: [
          'bg-gradient-to-r from-neutral-100 via-neutral-50 to-neutral-100 text-neutral-900 border border-neutral-300 font-bold',
          'hover:from-neutral-200 hover:via-neutral-100 hover:to-neutral-200 hover:border-neutral-400 hover:text-neutral-800',
          'active:from-neutral-300 active:via-neutral-200 active:to-neutral-300',
          'shadow-sm hover:shadow-md'
        ],
        success: [
          'bg-gradient-to-r from-green-600 via-green-700 to-green-600 text-white font-extrabold shadow-lg',
          'hover:from-green-700 hover:via-green-800 hover:to-green-700 hover:shadow-xl',
          'active:from-green-800 active:via-green-900 active:to-green-800',
          'border border-green-500/20'
        ],
        warning: [
          'bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-500 text-white font-extrabold shadow-lg',
          'hover:from-yellow-600 hover:via-yellow-700 hover:to-yellow-600 hover:shadow-xl',
          'active:from-yellow-700 active:via-yellow-800 active:to-yellow-700',
          'border border-yellow-400/20'
        ],
        danger: [
          'bg-gradient-to-r from-red-600 via-red-700 to-red-600 text-white font-extrabold shadow-lg',
          'hover:from-red-700 hover:via-red-800 hover:to-red-700 hover:shadow-xl',
          'active:from-red-800 active:via-red-900 active:to-red-800',
          'border border-red-500/20'
        ],
        ghost: [
          'bg-transparent text-neutral-800 font-bold',
          'hover:bg-gradient-to-r hover:from-neutral-100 hover:to-neutral-50 hover:text-neutral-900',
          'active:bg-gradient-to-r active:from-neutral-200 active:to-neutral-100'
        ],
        outline: [
          'bg-transparent border-2 border-neutral-300 text-neutral-800 font-bold',
          'hover:bg-gradient-to-r hover:from-neutral-50 hover:to-neutral-25 hover:border-neutral-400 hover:text-neutral-900',
          'active:bg-gradient-to-r active:from-neutral-100 active:to-neutral-50 active:border-neutral-500',
          'shadow-sm hover:shadow-md'
        ],
        link: [
          'bg-transparent text-blue-700 underline-offset-4 font-bold',
          'hover:underline hover:text-blue-800',
          'active:text-blue-900'
        ]
      },
      size: {
        xs: 'h-7 px-2 text-xs',
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-6 text-base',
        xl: 'h-12 px-8 text-base',
        icon: 'h-10 w-10 p-0'
      },
      urgency: {
        normal: '',
        urgent: [
          'ring-2 ring-yellow-300/50 animate-pulse',
          'shadow-lg shadow-yellow-200/50'
        ],
        critical: [
          'ring-2 ring-red-300/50 animate-pulse',
          'shadow-lg shadow-red-200/50',
          'relative overflow-hidden',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:animate-shimmer'
        ]
      },
      fullWidth: {
        true: 'w-full',
        false: ''
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      urgency: 'normal',
      fullWidth: false
    }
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
            className='h-4 w-4 animate-spin flex-shrink-0'
            aria-hidden='true'
          />
        )}
        {showLeftIcon && (
          <span
            className='flex-shrink-0 inline-flex items-center'
            aria-hidden='true'
          >
            {leftIcon}
          </span>
        )}

        {/* Button text - Enhanced with bolder typography */}
        {buttonText && (
          <span
            className={cn(
              'truncate font-bold tracking-wide inline-flex items-center',
              size === 'icon' && 'sr-only'
            )}
          >
            {buttonText}
          </span>
        )}

        {/* Right icon */}
        {showRightIcon && (
          <span
            className='flex-shrink-0 inline-flex items-center'
            aria-hidden='true'
          >
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
