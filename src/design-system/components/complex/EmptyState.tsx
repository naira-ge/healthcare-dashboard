/**
 * EmptyState Component
 * Consistent empty state display for data tables and lists
 */

import React from 'react';
import { Search, Users, Plus, RefreshCw } from 'lucide-react';
import { cn } from '../utils';
import { Button } from '../forms/Button';
import { type ComponentProps } from '../types';

export interface EmptyStateProps extends ComponentProps<'div'> {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'search' | 'error' | 'loading';
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    loading?: boolean;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  size?: 'sm' | 'md' | 'lg';
}

const defaultIcons = {
  default: Users,
  search: Search,
  error: RefreshCw,
  loading: RefreshCw,
};

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      className,
      title,
      description,
      icon,
      variant = 'default',
      action,
      secondaryAction,
      size = 'md',
      ...props
    },
    ref
  ) => {
    const IconComponent = icon || defaultIcons[variant];
    
    const sizeClasses = {
      sm: {
        container: 'py-8 px-4',
        icon: 'w-8 h-8',
        title: 'text-base',
        description: 'text-sm',
        spacing: 'space-y-3',
      },
      md: {
        container: 'py-12 px-6',
        icon: 'w-12 h-12',
        title: 'text-lg',
        description: 'text-sm',
        spacing: 'space-y-4',
      },
      lg: {
        container: 'py-16 px-8',
        icon: 'w-16 h-16',
        title: 'text-xl',
        description: 'text-base',
        spacing: 'space-y-6',
      },
    };
    
    const variantClasses = {
      default: {
        icon: 'text-neutral-400',
        title: 'text-neutral-900',
        description: 'text-neutral-600',
      },
      search: {
        icon: 'text-blue-400',
        title: 'text-neutral-900',
        description: 'text-neutral-600',
      },
      error: {
        icon: 'text-red-400',
        title: 'text-neutral-900',
        description: 'text-neutral-600',
      },
      loading: {
        icon: 'text-primary-400 animate-spin',
        title: 'text-neutral-900',
        description: 'text-neutral-600',
      },
    };
    
    const styles = sizeClasses[size];
    const colors = variantClasses[variant];

    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center justify-center text-center',
          styles.container,
          styles.spacing,
          className
        )}
        {...props}
      >
        {/* Icon */}
        {typeof IconComponent === 'function' ? (
          <IconComponent
            className={cn(styles.icon, colors.icon)}
            aria-hidden="true"
          />
        ) : (
          IconComponent && (
            <div className={cn(styles.icon, colors.icon, 'flex items-center justify-center')}>
              {IconComponent}
            </div>
          )
        )}
        
        {/* Title */}
        <h3 className={cn('font-semibold', styles.title, colors.title)}>
          {title}
        </h3>
        
        {/* Description */}
        {description && (
          <p className={cn('max-w-md', styles.description, colors.description)}>
            {description}
          </p>
        )}
        
        {/* Actions */}
        {(action || secondaryAction) && (
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {action && (
              <Button
                variant={action.variant || 'primary'}
                size={size === 'lg' ? 'lg' : 'md'}
                loading={action.loading}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            )}
            {secondaryAction && (
              <Button
                variant="outline"
                size={size === 'lg' ? 'lg' : 'md'}
                onClick={secondaryAction.onClick}
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';

export { EmptyState };
