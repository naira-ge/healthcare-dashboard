/**
 * UrgencyIndicator Component
 * Healthcare-specific urgency level indicator with animations
 */

import React from 'react';
import { AlertTriangle, Clock, Zap } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';
import { type ComponentProps, type UrgencyLevel } from '../types';

const urgencyVariants = cva(
  [
    'inline-flex items-center gap-1.5 rounded-md border font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
  ],
  {
    variants: {
      level: {
        normal: [
          'bg-neutral-50 text-neutral-700 border-neutral-200',
          'focus:ring-neutral-500',
        ],
        urgent: [
          'bg-yellow-50 text-yellow-800 border-yellow-200',
          'focus:ring-yellow-500',
          'animate-pulse',
        ],
        critical: [
          'bg-red-50 text-red-800 border-red-200',
          'focus:ring-red-500',
          'animate-pulse',
          'ring-2 ring-red-300/50',
        ],
      },
      size: {
        sm: 'px-2 py-1 text-xs',
        md: 'px-2.5 py-1.5 text-sm',
        lg: 'px-3 py-2 text-sm',
      },
      variant: {
        default: '',
        compact: 'px-1.5 py-1',
        icon: 'p-1.5',
      },
    },
    defaultVariants: {
      level: 'normal',
      size: 'md',
      variant: 'default',
    },
  }
);

const iconVariants = cva('flex-shrink-0', {
  variants: {
    size: {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
    },
    level: {
      normal: 'text-neutral-500',
      urgent: 'text-yellow-600',
      critical: 'text-red-600 animate-pulse',
    },
  },
});

export interface UrgencyIndicatorProps
  extends ComponentProps<'span'>,
    VariantProps<typeof urgencyVariants> {
  level: UrgencyLevel;
  showLabel?: boolean;
  showIcon?: boolean;
  animated?: boolean;
  onClick?: () => void;
}

const urgencyLabels: Record<UrgencyLevel, string> = {
  normal: 'Normal',
  urgent: 'Urgent',
  critical: 'Critical',
};

const urgencyDescriptions: Record<UrgencyLevel, string> = {
  normal: 'Standard priority level',
  urgent: 'Requires prompt attention',
  critical: 'Requires immediate attention',
};

const urgencyIcons: Record<UrgencyLevel, React.ComponentType<any>> = {
  normal: Clock,
  urgent: AlertTriangle,
  critical: Zap,
};

const UrgencyIndicator = React.forwardRef<HTMLSpanElement, UrgencyIndicatorProps>(
  (
    {
      className,
      level,
      size = 'md',
      variant = 'default',
      showLabel = true,
      showIcon = true,
      animated = true,
      onClick,
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const isInteractive = !!onClick;
    const label = urgencyLabels[level];
    const description = urgencyDescriptions[level];
    const IconComponent = urgencyIcons[level];
    
    // Determine if animations should be disabled
    const shouldAnimate = animated && (level === 'urgent' || level === 'critical');
    
    const baseProps = {
      ref,
      className: cn(
        urgencyVariants({ level, size, variant }),
        !shouldAnimate && level !== 'normal' && 'animate-none',
        isInteractive && 'cursor-pointer hover:opacity-80 active:scale-95',
        className
      ),
      'aria-label': ariaLabel || `Urgency level: ${label}. ${description}`,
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

    const iconElement = showIcon && (
      <IconComponent
        className={cn(
          iconVariants({ size, level }),
          !shouldAnimate && level === 'critical' && 'animate-none'
        )}
        aria-hidden="true"
      />
    );

    const labelElement = showLabel && (
      <span className="truncate">
        {label}
      </span>
    );

    // For icon-only variant, only show the icon
    if (variant === 'icon') {
      if (isInteractive) {
        return (
          <button type="button" {...baseProps}>
            {iconElement}
          </button>
        );
      }
      
      return (
        <span {...baseProps}>
          {iconElement}
        </span>
      );
    }

    if (isInteractive) {
      return (
        <button type="button" {...baseProps}>
          {iconElement}
          {labelElement}
        </button>
      );
    }

    return (
      <span {...baseProps}>
        {iconElement}
        {labelElement}
      </span>
    );
  }
);

UrgencyIndicator.displayName = 'UrgencyIndicator';

export { UrgencyIndicator, urgencyVariants };
