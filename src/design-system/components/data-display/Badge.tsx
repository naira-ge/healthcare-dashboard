/**
 * Badge Component
 * Modern, versatile badge component with multiple variants
 */

import React from 'react';
import { X } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';
import { type ComponentProps, type ColorVariant } from '../types';

const badgeVariants = cva(
  [
    'inline-flex items-center gap-1 rounded-full border font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-primary-100 text-primary-800 border-primary-200',
          'focus:ring-primary-500',
        ],
        secondary: [
          'bg-neutral-100 text-neutral-800 border-neutral-200',
          'focus:ring-neutral-500',
        ],
        success: [
          'bg-green-100 text-green-800 border-green-200',
          'focus:ring-green-500',
        ],
        warning: [
          'bg-yellow-100 text-yellow-800 border-yellow-200',
          'focus:ring-yellow-500',
        ],
        danger: [
          'bg-red-100 text-red-800 border-red-200',
          'focus:ring-red-500',
        ],
        info: [
          'bg-blue-100 text-blue-800 border-blue-200',
          'focus:ring-blue-500',
        ],
        neutral: [
          'bg-neutral-100 text-neutral-700 border-neutral-200',
          'focus:ring-neutral-500',
        ],
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
        lg: 'px-3 py-1.5 text-sm',
      },
      style: {
        solid: '',
        outline: 'bg-transparent',
        soft: '',
      },
    },
    compoundVariants: [
      // Outline style variants
      {
        style: 'outline',
        variant: 'primary',
        className: 'text-primary-700 border-primary-300 hover:bg-primary-50',
      },
      {
        style: 'outline',
        variant: 'secondary',
        className: 'text-neutral-700 border-neutral-300 hover:bg-neutral-50',
      },
      {
        style: 'outline',
        variant: 'success',
        className: 'text-green-700 border-green-300 hover:bg-green-50',
      },
      {
        style: 'outline',
        variant: 'warning',
        className: 'text-yellow-700 border-yellow-300 hover:bg-yellow-50',
      },
      {
        style: 'outline',
        variant: 'danger',
        className: 'text-red-700 border-red-300 hover:bg-red-50',
      },
      {
        style: 'outline',
        variant: 'info',
        className: 'text-blue-700 border-blue-300 hover:bg-blue-50',
      },
    ],
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
      style: 'solid',
    },
  }
);

export interface BadgeProps
  extends Omit<ComponentProps<'span'>, 'children'>,
    VariantProps<typeof badgeVariants> {
  children: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant,
      size,
      style,
      children,
      leftIcon,
      rightIcon,
      removable = false,
      onRemove,
      onClick,
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const isInteractive = !!(onClick || removable);
    const hasLeftIcon = !!leftIcon;
    const hasRightIcon = !!(rightIcon || removable);
    
    const handleRemove = (event: React.MouseEvent) => {
      event.stopPropagation();
      onRemove?.();
    };
    
    const handleClick = () => {
      onClick?.();
    };
    
    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (removable && (event.metaKey || event.ctrlKey)) {
          onRemove?.();
        } else {
          onClick?.();
        }
      }
      if (event.key === 'Backspace' || event.key === 'Delete') {
        if (removable) {
          event.preventDefault();
          onRemove?.();
        }
      }
    };

    const baseProps = {
      ref,
      className: cn(
        badgeVariants({ variant, size, style }),
        isInteractive && [
          'cursor-pointer hover:opacity-80 active:scale-95',
          'focus:ring-2 focus:ring-offset-2',
        ],
        className
      ),
      'aria-label': ariaLabel,
      role: onClick ? 'button' : removable ? 'button' : undefined,
      tabIndex: isInteractive ? 0 : undefined,
      onClick: onClick ? handleClick : undefined,
      onKeyDown: isInteractive ? handleKeyDown : undefined,
      ...props,
    };

    return (
      <span {...baseProps}>
        {/* Left icon */}
        {hasLeftIcon && (
          <span 
            className="flex-shrink-0 -ml-0.5" 
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}
        
        {/* Content */}
        <span className="truncate">
          {children}
        </span>
        
        {/* Right icon or remove button */}
        {hasRightIcon && (
          <span className="flex-shrink-0 -mr-0.5">
            {removable ? (
              <button
                type="button"
                className={cn(
                  'inline-flex items-center justify-center rounded-full',
                  'hover:bg-black/10 active:bg-black/20 transition-colors',
                  'focus:outline-none focus:ring-1 focus:ring-offset-1',
                  size === 'sm' && 'w-3 h-3',
                  size === 'md' && 'w-4 h-4',
                  size === 'lg' && 'w-5 h-5'
                )}
                onClick={handleRemove}
                aria-label={`Remove ${children}`}
                tabIndex={-1}
              >
                <X 
                  className={cn(
                    size === 'sm' && 'w-2 h-2',
                    size === 'md' && 'w-3 h-3',
                    size === 'lg' && 'w-3.5 h-3.5'
                  )}
                />
              </button>
            ) : (
              <span aria-hidden="true">
                {rightIcon}
              </span>
            )}
          </span>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge, badgeVariants };
