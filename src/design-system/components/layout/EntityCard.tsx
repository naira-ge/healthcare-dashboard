/**
 * Design System Entity Card Component
 * Reusable card component for displaying entity information (patients, appointments, users)
 * Following DDD principles and healthcare UI standards
 */

'use client';

import React from 'react';
import { cn } from '@/design-system/components/utils';
import { Button } from '../forms/Button';
import { Badge } from '../data-display/Badge';
import { Eye, Edit, MoreHorizontal } from 'lucide-react';

export interface EntityCardHeader {
  readonly title: string;
  readonly subtitle?: string;
  readonly avatar?: React.ReactNode;
  readonly status?: {
    label: string;
    variant:
      | 'info'
      | 'warning'
      | 'success'
      | 'primary'
      | 'secondary'
      | 'danger'
      | 'neutral';
  };
  readonly priority?: {
    label: string;
    level: 'low' | 'medium' | 'high' | 'critical';
  };
}

export interface EntityCardMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly unit?: string;
  readonly icon?: React.ReactNode;
  readonly color?: 'blue' | 'green' | 'purple' | 'red' | 'orange' | 'emerald';
}

export interface EntityCardAction {
  readonly id: string;
  readonly label: string;
  readonly icon?: React.ReactNode;
  readonly variant?: 'primary' | 'secondary' | 'ghost';
  readonly onClick: () => void;
  readonly disabled?: boolean;
}

export interface EntityCardProps {
  readonly header: EntityCardHeader;
  readonly metrics?: EntityCardMetric[];
  readonly content?: React.ReactNode;
  readonly actions?: EntityCardAction[];
  readonly className?: string;
  readonly variant?: 'default' | 'healthcare' | 'compact';
  readonly interactive?: boolean;
  readonly onClick?: () => void;
}

export function EntityCard({
  header,
  metrics,
  content,
  actions,
  className,
  variant = 'default',
  interactive = false,
  onClick
}: EntityCardProps) {
  const baseClasses = [
    'group bg-white border border-neutral-200/60 shadow-sm transition-all duration-300 overflow-hidden relative'
  ];

  const variantClasses = {
    default: 'rounded-2xl hover:shadow-lg',
    healthcare: 'rounded-3xl hover:shadow-xl hover:shadow-blue-500/10',
    compact: 'rounded-xl hover:shadow-md'
  };

  const interactiveClasses = interactive
    ? ['cursor-pointer hover:scale-[1.02]']
    : [];

  const cardClasses = cn(
    baseClasses,
    variantClasses[variant],
    interactiveClasses,
    className
  );

  const getMetricColor = (color: EntityCardMetric['color']) => {
    const colorClasses = {
      blue: 'bg-blue-50/80 border-blue-100/50 text-blue-600',
      green: 'bg-green-50/80 border-green-100/50 text-green-600',
      purple: 'bg-purple-50/80 border-purple-100/50 text-purple-600',
      red: 'bg-red-50/80 border-red-100/50 text-red-600',
      orange: 'bg-orange-50/80 border-orange-100/50 text-orange-600',
      emerald: 'bg-emerald-50/80 border-emerald-100/50 text-emerald-600'
    };
    return colorClasses[color || 'blue'];
  };

  const getPriorityIndicator = (
    level: EntityCardHeader['priority']['level']
  ) => {
    const indicators = {
      low: 'w-3 h-3 bg-green-500 rounded-full',
      medium: 'w-3 h-3 bg-yellow-500 rounded-full',
      high: 'w-3 h-3 bg-orange-500 rounded-full',
      critical: 'w-3 h-3 bg-red-500 rounded-full animate-pulse'
    };
    return indicators[level];
  };

  const defaultActions: EntityCardAction[] = [
    {
      id: 'view',
      label: 'View Details',
      icon: <Eye className='w-4 h-4' />,
      variant: 'ghost',
      onClick: () => {}
    },
    {
      id: 'edit',
      label: 'Edit',
      icon: <Edit className='w-4 h-4' />,
      variant: 'ghost',
      onClick: () => {}
    },
    {
      id: 'more',
      label: 'More options',
      icon: <MoreHorizontal className='w-4 h-4' />,
      variant: 'ghost',
      onClick: () => {}
    }
  ];

  const cardActions = actions || defaultActions;

  const getGridCols = (count: number): string => {
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 md:grid-cols-2';
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (
      interactive &&
      onClick &&
      (event.key === 'Enter' || event.key === ' ')
    ) {
      event.preventDefault();
      onClick();
    }
  };

  if (interactive && onClick) {
    return (
      <button
        className={cn(cardClasses, 'w-full text-left')}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        type='button'
        aria-label={`View details for ${header.title}`}
      >
        <CardContent />
      </button>
    );
  }

  return (
    <div className={cardClasses}>
      <CardContent />
    </div>
  );

  function CardContent() {
    return (
      <>
        {/* Status Bar */}
        {header.status && (
          <div className='h-2 w-full bg-gradient-to-r from-blue-500 to-indigo-500' />
        )}

        <div
          className={cn(
            variant === 'compact' ? 'p-4' : 'p-6',
            variant === 'healthcare' ? 'p-8' : ''
          )}
        >
          {/* Header Section */}
          <div className='flex items-start justify-between mb-4'>
            <div className='flex items-start space-x-3 flex-1'>
              {header.avatar && (
                <div className='flex-shrink-0'>{header.avatar}</div>
              )}
              <div className='flex-1 min-w-0'>
                <h3
                  className={cn(
                    'font-bold text-neutral-900 group-hover:text-blue-600 transition-colors truncate',
                    variant === 'compact' ? 'text-base' : 'text-lg',
                    variant === 'healthcare' ? 'text-xl' : ''
                  )}
                >
                  {header.title}
                </h3>
                {header.subtitle && (
                  <p
                    className={cn(
                      'text-neutral-500 font-medium',
                      variant === 'compact' ? 'text-xs' : 'text-sm'
                    )}
                  >
                    {header.subtitle}
                  </p>
                )}
                <div className='flex items-center gap-2 mt-2'>
                  {header.status && (
                    <Badge
                      variant={header.status.variant}
                      className='font-semibold text-xs'
                    >
                      {header.status.label}
                    </Badge>
                  )}
                  {header.priority && (
                    <div className='flex items-center gap-1'>
                      <div
                        className={getPriorityIndicator(header.priority.level)}
                      />
                      <span className='text-xs font-medium text-neutral-600'>
                        {header.priority.label}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Section */}
          {metrics && metrics.length > 0 && (
            <div className={cn('grid gap-3 mb-4', getGridCols(metrics.length))}>
              {metrics.map((metric) => (
                <div
                  key={metric.id}
                  className={cn(
                    'rounded-xl p-3 border hover:shadow-md transition-all duration-300',
                    getMetricColor(metric.color)
                  )}
                >
                  <div className='flex items-center space-x-2 mb-2'>
                    {metric.icon && (
                      <div className='w-6 h-6 flex items-center justify-center'>
                        {metric.icon}
                      </div>
                    )}
                    <span className='text-xs font-bold uppercase tracking-wide'>
                      {metric.label}
                    </span>
                  </div>
                  <div className='flex items-baseline space-x-1'>
                    <span className='text-lg font-bold text-neutral-900'>
                      {metric.value}
                    </span>
                    {metric.unit && (
                      <span className='text-sm font-medium text-neutral-600'>
                        {metric.unit}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Content Section */}
          {content && <div className='mb-4'>{content}</div>}

          {/* Actions Section */}
          <div
            className={cn(
              'flex space-x-2 pt-4 border-t border-neutral-200',
              variant === 'compact' ? 'pt-3' : 'pt-4'
            )}
          >
            {cardActions.slice(0, 2).map((action) => (
              <Button
                key={action.id}
                variant='outline'
                size='sm'
                onClick={action.onClick}
                disabled={action.disabled}
                className={cn(
                  'flex-1 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300',
                  action.variant === 'primary' &&
                    'border-blue-200/50 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700',
                  action.variant === 'secondary' &&
                    'border-green-200/50 hover:border-green-300 hover:bg-green-50 hover:text-green-700'
                )}
              >
                {action.icon && <span className='mr-2'>{action.icon}</span>}
                {action.label}
              </Button>
            ))}
            {cardActions.length > 2 && (
              <Button
                variant='ghost'
                size='sm'
                onClick={cardActions[2].onClick}
                className='px-3 hover:bg-neutral-100 hover:shadow-md rounded-xl transition-all duration-300'
              >
                {cardActions[2].icon}
              </Button>
            )}
          </div>
        </div>
      </>
    );
  }
}
