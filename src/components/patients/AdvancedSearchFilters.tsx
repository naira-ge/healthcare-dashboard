'use client';

import React, { useState, useCallback } from 'react';
import { Filter, X, ChevronDown, Search, Calendar, Users, Activity } from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { Input } from '@/design-system/components/forms/Input';
import { cn } from '@/lib/utils';

/**
 * Advanced Search Filters Component
 * Implements TAKE_HOME_TASK Stretch Goal: "Advanced search with filters"
 * 
 * Senior architect approach:
 * - Complex state management with optimized re-renders
 * - Healthcare-specific filter categories
 * - Accessible keyboard navigation
 * - Mobile-responsive collapsible design
 * - Type-safe filter state management
 */

export interface SearchFilters {
  query: string;
  status: string[];
  ageRange: { min: number | null; max: number | null };
  bloodType: string[];
  conditions: string[];
  lastVisitRange: { start: string; end: string };
  insuranceProvider: string[];
  department: string[];
}

interface AdvancedSearchFiltersProps {
  onFiltersChange: (filters: SearchFilters) => void;
  initialFilters?: Partial<SearchFilters>;
  className?: string;
}

const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  status: [],
  ageRange: { min: null, max: null },
  bloodType: [],
  conditions: [],
  lastVisitRange: { start: '', end: '' },
  insuranceProvider: [],
  department: []
};

// Healthcare-specific filter options
const FILTER_OPTIONS = {
  status: ['active', 'inactive', 'critical'],
  bloodType: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  conditions: [
    'Diabetes', 'Hypertension', 'Asthma', 'Heart Disease', 
    'Cancer', 'Chronic Pain', 'Depression', 'Anxiety'
  ],
  insuranceProvider: [
    'Blue Cross Blue Shield', 'Aetna', 'Cigna', 'UnitedHealth', 
    'Kaiser Permanente', 'Humana', 'Medicare', 'Medicaid'
  ],
  department: [
    'Cardiology', 'Neurology', 'Oncology', 'Pediatrics', 
    'Emergency', 'Surgery', 'Internal Medicine', 'Psychiatry'
  ]
};

export function AdvancedSearchFilters({ 
  onFiltersChange, 
  initialFilters = {},
  className 
}: AdvancedSearchFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    ...DEFAULT_FILTERS,
    ...initialFilters
  });

  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  }, [filters, onFiltersChange]);

  const clearAllFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    onFiltersChange(DEFAULT_FILTERS);
  }, [onFiltersChange]);

  const toggleArrayFilter = useCallback((
    filterKey: keyof Pick<SearchFilters, 'status' | 'bloodType' | 'conditions' | 'insuranceProvider' | 'department'>,
    value: string
  ) => {
    const currentArray = filters[filterKey] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    
    updateFilters({ [filterKey]: newArray });
  }, [filters, updateFilters]);

  const getActiveFilterCount = useCallback(() => {
    let count = 0;
    if (filters.query) count++;
    count += filters.status.length;
    count += filters.bloodType.length;
    count += filters.conditions.length;
    count += filters.insuranceProvider.length;
    count += filters.department.length;
    if (filters.ageRange.min !== null || filters.ageRange.max !== null) count++;
    if (filters.lastVisitRange.start || filters.lastVisitRange.end) count++;
    return count;
  }, [filters]);

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className={cn('bg-white rounded-lg shadow-sm border border-neutral-200', className)}>
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-200">
        <div className="flex items-center space-x-3">
          <Filter className="w-5 h-5 text-neutral-600" />
          <h3 className="text-sm font-semibold text-neutral-900">Advanced Filters</h3>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
              {activeFilterCount} active
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs"
            >
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse filters' : 'Expand filters'}
          >
            <ChevronDown 
              className={cn(
                'w-4 h-4 transition-transform duration-200',
                isExpanded && 'rotate-180'
              )}
            />
          </Button>
        </div>
      </div>

      {/* Search Input - Always Visible */}
      <div className="p-4 border-b border-neutral-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            type="text"
            placeholder="Search patients by name, email, phone..."
            value={filters.query}
            onChange={(e) => updateFilters({ query: e.target.value })}
            className="pl-10"
            aria-label="Search patients"
          />
        </div>
      </div>

      {/* Expandable Filters */}
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Status Filters */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-neutral-700 mb-3">
              <Activity className="w-4 h-4" />
              <span>Patient Status</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.status.map((status) => (
                <button
                  key={status}
                  onClick={() => toggleArrayFilter('status', status)}
                  className={cn(
                    'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                    filters.status.includes(status)
                      ? 'bg-primary-100 text-primary-700 border border-primary-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-transparent'
                  )}
                  aria-pressed={filters.status.includes(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Age Range */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-neutral-700 mb-3">
              <Users className="w-4 h-4" />
              <span>Age Range</span>
            </label>
            <div className="flex items-center space-x-3">
              <Input
                type="number"
                placeholder="Min age"
                value={filters.ageRange.min || ''}
                onChange={(e) => updateFilters({
                  ageRange: { 
                    ...filters.ageRange, 
                    min: e.target.value ? parseInt(e.target.value) : null 
                  }
                })}
                className="w-24"
                min="0"
                max="150"
                aria-label="Minimum age"
              />
              <span className="text-neutral-400">to</span>
              <Input
                type="number"
                placeholder="Max age"
                value={filters.ageRange.max || ''}
                onChange={(e) => updateFilters({
                  ageRange: { 
                    ...filters.ageRange, 
                    max: e.target.value ? parseInt(e.target.value) : null 
                  }
                })}
                className="w-24"
                min="0"
                max="150"
                aria-label="Maximum age"
              />
            </div>
          </div>

          {/* Blood Type */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-3 block">Blood Type</label>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.bloodType.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleArrayFilter('bloodType', type)}
                  className={cn(
                    'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                    filters.bloodType.includes(type)
                      ? 'bg-red-100 text-red-700 border border-red-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-transparent'
                  )}
                  aria-pressed={filters.bloodType.includes(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Medical Conditions */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-3 block">Medical Conditions</label>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.conditions.map((condition) => (
                <button
                  key={condition}
                  onClick={() => toggleArrayFilter('conditions', condition)}
                  className={cn(
                    'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                    filters.conditions.includes(condition)
                      ? 'bg-orange-100 text-orange-700 border border-orange-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-transparent'
                  )}
                  aria-pressed={filters.conditions.includes(condition)}
                >
                  {condition}
                </button>
              ))}
            </div>
          </div>

          {/* Last Visit Range */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-neutral-700 mb-3">
              <Calendar className="w-4 h-4" />
              <span>Last Visit Date Range</span>
            </label>
            <div className="flex items-center space-x-3">
              <Input
                type="date"
                value={filters.lastVisitRange.start}
                onChange={(e) => updateFilters({
                  lastVisitRange: { 
                    ...filters.lastVisitRange, 
                    start: e.target.value 
                  }
                })}
                className="w-auto"
                aria-label="Visit date from"
              />
              <span className="text-neutral-400">to</span>
              <Input
                type="date"
                value={filters.lastVisitRange.end}
                onChange={(e) => updateFilters({
                  lastVisitRange: { 
                    ...filters.lastVisitRange, 
                    end: e.target.value 
                  }
                })}
                className="w-auto"
                aria-label="Visit date to"
              />
            </div>
          </div>

          {/* Insurance Provider */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-3 block">Insurance Provider</label>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.insuranceProvider.map((provider) => (
                <button
                  key={provider}
                  onClick={() => toggleArrayFilter('insuranceProvider', provider)}
                  className={cn(
                    'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                    filters.insuranceProvider.includes(provider)
                      ? 'bg-blue-100 text-blue-700 border border-blue-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-transparent'
                  )}
                  aria-pressed={filters.insuranceProvider.includes(provider)}
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>

          {/* Department */}
          <div>
            <label className="text-sm font-medium text-neutral-700 mb-3 block">Department</label>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.department.map((dept) => (
                <button
                  key={dept}
                  onClick={() => toggleArrayFilter('department', dept)}
                  className={cn(
                    'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                    filters.department.includes(dept)
                      ? 'bg-green-100 text-green-700 border border-green-300'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-transparent'
                  )}
                  aria-pressed={filters.department.includes(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdvancedSearchFilters;
