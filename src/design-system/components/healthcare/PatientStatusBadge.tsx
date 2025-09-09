/**
 * PatientStatusBadge Component
 * Healthcare-specific status badge with animations and accessibility
 */

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';
import { type ComponentProps, type PatientStatus } from '../types';

const patientStatusVariants = cva(
  [
    'inline-flex items-center gap-1.5 rounded-full border font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
  ],
  {
    variants: {
      status: {
        active: [
          'bg-green-50 text-green-800 border-green-200',
          'focus:ring-green-500',
        ],
        inactive: [
          'bg-neutral-50 text-neutral-700 border-neutral-200',
          'focus:ring-neutral-500',
        ],
        critical: [
          'bg-red-50 text-red-800 border-red-200',
          'focus:ring-red-500',
          'animate-pulse',
        ],
        pending: [
          'bg-yellow-50 text-yellow-800 border-yellow-200',
          'focus:ring-yellow-500',
        ],
        discharged: [
          'bg-blue-50 text-blue-800 border-blue-200',
          'focus:ring-blue-500',
        ],
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
        lg: 'px-3 py-1.5 text-sm',
      },
      variant: {
        default: '',
        dot: 'pr-2 pl-1.5',
        icon: 'pr-2 pl-1.5',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'default',
    },
  }
);

const statusIndicatorVariants = cva(
  'rounded-full flex-shrink-0',
  {
    variants: {
      status: {
        active: 'bg-green-500',
        inactive: 'bg-neutral-400',
        critical: 'bg-red-500 animate-pulse',
        pending: 'bg-yellow-500',
        discharged: 'bg-blue-500',
      },
      size: {
        sm: 'w-1.5 h-1.5',
        md: 'w-2 h-2',
        lg: 'w-2.5 h-2.5',
      },
    },
  }
);

export interface PatientStatusBadgeProps
  extends Omit<ComponentProps<'span'>, 'children'>,
    VariantProps<typeof patientStatusVariants> {
  status: PatientStatus;
  showLabel?: boolean;
  showIndicator?: boolean;
  animated?: boolean;
  onClick?: () => void;
}

const statusLabels: Record<PatientStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  critical: 'Critical',
  pending: 'Pending',
  discharged: 'Discharged',
};

const statusDescriptions: Record<PatientStatus, string> = {
  active: 'Patient is currently under active care',
  inactive: 'Patient is not currently receiving care',
  critical: 'Patient requires immediate attention',
  pending: 'Patient status is pending review',
  discharged: 'Patient has been discharged from care',
};

const PatientStatusBadge = React.forwardRef<HTMLSpanElement, PatientStatusBadgeProps>(
  (
    {
      className,
      status,
      size = 'md',
      variant = 'default',
      showLabel = true,
      showIndicator = true,
      animated = true,
      onClick,
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const isInteractive = !!onClick;
    const label = statusLabels[status];
    const description = statusDescriptions[status];
    
    // Determine if we should show the status indicator dot
    const shouldShowIndicator = showIndicator && (variant === 'dot' || variant === 'icon');
    
    // Base component props
    const baseProps = {
      ref,
      className: cn(
        patientStatusVariants({ status, size, variant }),
        isInteractive && 'cursor-pointer hover:opacity-80 active:scale-95',
        !animated && status === 'critical' && 'animate-none',
        className
      ),
      'aria-label': ariaLabel || `Patient status: ${label}. ${description}`,
      role: isInteractive ? 'button' : 'status',
      tabIndex: isInteractive ? 0 : undefined,
      onClick,
      onKeyDown: isInteractive
        ? (event: React.KeyboardEvent) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onClick?.();
            }
          }
        : undefined,
      ...props,
    };

    if (isInteractive) {
      return (
        <button type="button" {...baseProps}>
          {shouldShowIndicator && (
            <span
              className={cn(
                statusIndicatorVariants({ status, size }),
                !animated && status === 'critical' && 'animate-none'
              )}
              aria-hidden="true"
            />
          )}
          {showLabel && (
            <span className="truncate">
              {label}
            </span>
          )}
        </button>
      );
    }

    return (
      <span {...baseProps}>
        {shouldShowIndicator && (
          <span
            className={cn(
              statusIndicatorVariants({ status, size }),
              !animated && status === 'critical' && 'animate-none'
            )}
            aria-hidden="true"
          />
        )}
        {showLabel && (
          <span className="truncate">
            {label}
          </span>
        )}
      </span>
    );
  }
);

PatientStatusBadge.displayName = 'PatientStatusBadge';

export { PatientStatusBadge, patientStatusVariants };
