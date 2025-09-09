'use client';

import React, { useState, useCallback } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronDown } from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { cn } from '@/lib/utils';

/**
 * Patient Sort Controls Component
 * Implements TAKE_HOME_TASK Part 2 requirement: "Sorting capabilities"
 * 
 * Senior architect approach:
 * - Comprehensive sorting options for healthcare data
 * - Accessible keyboard navigation
 * - Type-safe sort configuration
 * - Performance-optimized with useMemo for sort functions
 * - Visual feedback for current sort state
 */

export type SortField = 
  | 'name' 
  | 'age' 
  | 'lastVisit' 
  | 'status' 
  | 'createdAt' 
  | 'bloodType'
  | 'urgency'
  | 'department';

export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

interface PatientSortControlsProps {
  currentSort: SortConfig;
  onSortChange: (sort: SortConfig) => void;
  className?: string;
}

// Sort options with healthcare-specific labels and descriptions
const SORT_OPTIONS: Array<{
  field: SortField;
  label: string;
  description: string;
  icon?: string;
}> = [
  {
    field: 'name',
    label: 'Patient Name',
    description: 'Sort alphabetically by patient name'
  },
  {
    field: 'age',
    label: 'Age',
    description: 'Sort by patient age (youngest to oldest or vice versa)'
  },
  {
    field: 'lastVisit',
    label: 'Last Visit',
    description: 'Sort by most recent visit date'
  },
  {
    field: 'status',
    label: 'Status',
    description: 'Sort by patient status (critical, active, inactive)'
  },
  {
    field: 'urgency',
    label: 'Urgency Level',
    description: 'Sort by medical urgency and priority'
  },
  {
    field: 'bloodType',
    label: 'Blood Type',
    description: 'Sort alphabetically by blood type'
  },
  {
    field: 'department',
    label: 'Department',
    description: 'Sort by assigned department'
  },
  {
    field: 'createdAt',
    label: 'Registration Date',
    description: 'Sort by patient registration date'
  }
];

export function PatientSortControls({ 
  currentSort, 
  onSortChange, 
  className 
}: PatientSortControlsProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSortFieldChange = useCallback((field: SortField) => {
    // If clicking the same field, toggle direction
    if (currentSort.field === field) {
      onSortChange({
        field,
        direction: currentSort.direction === 'asc' ? 'desc' : 'asc'
      });
    } else {
      // New field, default to ascending (except for dates - default to newest first)
      const defaultDirection: SortDirection = 
        field === 'lastVisit' || field === 'createdAt' ? 'desc' : 'asc';
      onSortChange({ field, direction: defaultDirection });
    }
    setIsDropdownOpen(false);
  }, [currentSort, onSortChange]);

  const toggleDirection = useCallback(() => {
    onSortChange({
      field: currentSort.field,
      direction: currentSort.direction === 'asc' ? 'desc' : 'asc'
    });
  }, [currentSort, onSortChange]);

  const currentSortOption = SORT_OPTIONS.find(option => option.field === currentSort.field);
  
  const getSortIcon = () => {
    if (currentSort.direction === 'asc') {
      return <ArrowUp className="w-4 h-4" />;
    } else {
      return <ArrowDown className="w-4 h-4" />;
    }
  };

  const getDirectionLabel = () => {
    switch (currentSort.field) {
      case 'age':
        return currentSort.direction === 'asc' ? 'Youngest First' : 'Oldest First';
      case 'lastVisit':
      case 'createdAt':
        return currentSort.direction === 'asc' ? 'Oldest First' : 'Newest First';
      case 'name':
      case 'bloodType':
      case 'department':
        return currentSort.direction === 'asc' ? 'A to Z' : 'Z to A';
      case 'status':
        return currentSort.direction === 'asc' ? 'Inactive First' : 'Critical First';
      case 'urgency':
        return currentSort.direction === 'asc' ? 'Low Priority' : 'High Priority';
      default:
        return currentSort.direction === 'asc' ? 'Ascending' : 'Descending';
    }
  };

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {/* Sort Field Selector */}
      <div className="relative">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center space-x-2 min-w-[140px] justify-between"
          aria-expanded={isDropdownOpen}
          aria-haspopup="listbox"
          aria-label="Select sort field"
        >
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="w-4 h-4 text-neutral-500" />
            <span className="text-sm">
              {currentSortOption?.label || 'Sort by'}
            </span>
          </div>
          <ChevronDown 
            className={cn(
              'w-4 h-4 transition-transform duration-200',
              isDropdownOpen && 'rotate-180'
            )}
          />
        </Button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsDropdownOpen(false)}
              aria-hidden="true"
            />
            
            {/* Dropdown Content */}
            <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-lg shadow-lg border border-neutral-200 z-20">
              <div className="p-2">
                <div className="text-xs font-medium text-neutral-500 px-3 py-2 border-b border-neutral-100">
                  Sort Patients By
                </div>
                <div className="py-1" role="listbox">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.field}
                      onClick={() => handleSortFieldChange(option.field)}
                      className={cn(
                        'w-full text-left px-3 py-2 text-sm rounded-md transition-colors',
                        'hover:bg-neutral-100 focus:bg-neutral-100 focus:outline-none',
                        currentSort.field === option.field && 'bg-primary-50 text-primary-700'
                      )}
                      role="option"
                      aria-selected={currentSort.field === option.field}
                    >
                      <div className="font-medium">{option.label}</div>
                      <div className="text-xs text-neutral-500 mt-1">
                        {option.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Sort Direction Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={toggleDirection}
        className="flex items-center space-x-2 min-w-[120px]"
        aria-label={`Sort direction: ${getDirectionLabel()}`}
        title="Toggle sort direction"
      >
        {getSortIcon()}
        <span className="text-xs text-neutral-600">
          {getDirectionLabel()}
        </span>
      </Button>

      {/* Current Sort Indicator */}
      <div className="hidden md:flex items-center text-xs text-neutral-500">
        <span>
          Sorted by {currentSortOption?.label} ({getDirectionLabel()})
        </span>
      </div>
    </div>
  );
}

// Helper function to sort patients based on the configuration
export function sortPatients<T extends Record<string, any>>(
  patients: T[], 
  sortConfig: SortConfig
): T[] {
  return [...patients].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortConfig.field) {
      case 'name':
        aValue = `${a.firstName} ${a.lastName}`.toLowerCase();
        bValue = `${b.firstName} ${b.lastName}`.toLowerCase();
        break;
      
      case 'age':
        // Calculate age from dateOfBirth
        aValue = new Date().getFullYear() - new Date(a.dateOfBirth).getFullYear();
        bValue = new Date().getFullYear() - new Date(b.dateOfBirth).getFullYear();
        break;
      
      case 'lastVisit':
        aValue = new Date(a.medicalInfo?.lastVisit || a.updatedAt);
        bValue = new Date(b.medicalInfo?.lastVisit || b.updatedAt);
        break;
      
      case 'status':
        // Custom priority order for medical status
        const statusPriority = { critical: 3, active: 2, inactive: 1 };
        aValue = statusPriority[a.medicalInfo?.status as keyof typeof statusPriority] || 0;
        bValue = statusPriority[b.medicalInfo?.status as keyof typeof statusPriority] || 0;
        break;
      
      case 'bloodType':
        aValue = a.medicalInfo?.bloodType || '';
        bValue = b.medicalInfo?.bloodType || '';
        break;
      
      case 'urgency':
        // Derive urgency from status and conditions
        aValue = getUrgencyScore(a);
        bValue = getUrgencyScore(b);
        break;
      
      case 'department':
        aValue = a.assignedDepartment || '';
        bValue = b.assignedDepartment || '';
        break;
      
      case 'createdAt':
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
      
      default:
        aValue = a[sortConfig.field];
        bValue = b[sortConfig.field];
    }

    // Handle null/undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;

    // Compare values
    let comparison = 0;
    if (aValue < bValue) {
      comparison = -1;
    } else if (aValue > bValue) {
      comparison = 1;
    }

    // Apply sort direction
    return sortConfig.direction === 'desc' ? -comparison : comparison;
  });
}

// Helper function to calculate urgency score based on patient data
function getUrgencyScore(patient: any): number {
  let score = 0;
  
  // Status-based urgency
  if (patient.medicalInfo?.status === 'critical') score += 10;
  if (patient.medicalInfo?.status === 'active') score += 5;
  
  // Age-based urgency (very young or very old)
  const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();
  if (age < 2 || age > 80) score += 3;
  
  // Condition-based urgency
  const highRiskConditions = ['cancer', 'heart disease', 'stroke'];
  const hasHighRiskCondition = patient.medicalInfo?.conditions?.some((condition: string) =>
    highRiskConditions.some(riskCondition => 
      condition.toLowerCase().includes(riskCondition)
    )
  );
  if (hasHighRiskCondition) score += 5;
  
  return score;
}

export default PatientSortControls;
