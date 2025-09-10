/**
 * Design System Filter Controls Component
 * Reusable filter control layout for management pages
 * Following DDD principles for consistent UI patterns
 */

'use client';

import React from 'react';
import { cn } from '@/design-system/components/utils';
import { SearchInput } from '../complex/SearchInput';
import { EnhancedSelect, SelectOption } from '../forms/EnhancedSelect';
import { Button } from '../forms/Button';
import { Grid, List } from 'lucide-react';

export interface FilterControl {
  readonly id: string;
  readonly label: string;
  readonly options: SelectOption[];
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly variant?: 'default' | 'healthcare' | 'form';
  readonly width?: 'sm' | 'md' | 'lg';
}

export interface FilterControlsProps {
  readonly searchQuery: string;
  readonly onSearchChange: (query: string) => void;
  readonly searchPlaceholder?: string;
  readonly filters: FilterControl[];
  readonly viewMode?: 'list' | 'grid';
  readonly onViewModeChange?: (mode: 'list' | 'grid') => void;
  readonly actions?: React.ReactNode;
  readonly className?: string;
  readonly layout?: 'horizontal' | 'vertical';
  readonly variant?: 'default' | 'healthcare' | 'compact';
}

export function FilterControls({
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters,
  viewMode,
  onViewModeChange,
  actions,
  className,
  layout = 'horizontal',
  variant = 'default'
}: FilterControlsProps) {
  const containerClasses = {
    default: 'bg-white rounded-2xl border border-neutral-200/60 shadow-sm p-6',
    healthcare:
      'bg-gradient-to-r from-white via-blue-50/30 to-white rounded-2xl border border-blue-100/50 shadow-sm p-6',
    compact: 'bg-white rounded-xl border border-neutral-200 shadow-sm p-4'
  };

  const getFilterWidth = (width: FilterControl['width']) => {
    switch (width) {
      case 'sm':
        return 'min-w-[100px]';
      case 'md':
        return 'min-w-[140px]';
      case 'lg':
        return 'min-w-[180px]';
      default:
        return 'min-w-[120px]';
    }
  };

  return (
    <div className={cn(containerClasses[variant], className)}>
      <div
        className={cn(
          'flex gap-4',
          layout === 'vertical'
            ? 'flex-col'
            : 'flex-col lg:flex-row lg:items-center lg:justify-between'
        )}
      >
        {/* Search Section */}
        <div className='flex-1'>
          <SearchInput
            value={searchQuery}
            onChange={onSearchChange}
            placeholder={searchPlaceholder}
            className={cn('w-full', variant === 'compact' ? 'h-10' : 'h-12')}
            size={variant === 'compact' ? 'sm' : 'md'}
          />
        </div>

        {/* Filters and Controls Section */}
        <div className='flex flex-wrap items-center gap-3'>
          {/* Filter Selects */}
          {filters.map((filter) => (
            <div key={filter.id} className={getFilterWidth(filter.width)}>
              <EnhancedSelect
                value={filter.options.find(option => option.value === filter.value) || null}
                onChange={(selectedOption) => {
                  if (selectedOption && !Array.isArray(selectedOption)) {
                    filter.onChange(selectedOption.value);
                  }
                }}
                options={filter.options}
                placeholder={filter.label}
                variant={filter.variant || 'default'}
                size={variant === 'compact' ? 'sm' : 'md'}
                isSearchable={false}
                isClearable={false}
                aria-label={filter.label}
              />
            </div>
          ))}

          {/* View Mode Toggle */}
          {viewMode && onViewModeChange && (
            <div className='flex bg-gradient-to-r from-neutral-100 to-neutral-50 rounded-xl p-1.5 shadow-inner border border-neutral-200'>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size='sm'
                onClick={() => onViewModeChange('list')}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg font-bold tracking-wide transition-all duration-300 transform px-3 py-2',
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg font-extrabold scale-105'
                    : 'text-neutral-700 hover:text-neutral-900 hover:bg-white/80 font-semibold'
                )}
                aria-label='List view'
              >
                <List className='w-4 h-4 flex-shrink-0' />
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size='sm'
                onClick={() => onViewModeChange('grid')}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg font-bold tracking-wide transition-all duration-300 transform px-3 py-2',
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg font-extrabold scale-105'
                    : 'text-neutral-700 hover:text-neutral-900 hover:bg-white/80 font-semibold'
                )}
                aria-label='Grid view'
              >
                <Grid className='w-4 h-4 flex-shrink-0' />
              </Button>
            </div>
          )}

          {/* Custom Actions */}
          {actions && <div className='flex items-center gap-2'>{actions}</div>}
        </div>
      </div>
    </div>
  );
}
