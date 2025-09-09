/**
 * PatientList Component
 * Advanced patient list with search, filtering, sorting, and pagination
 */

'use client';

import React from 'react';
import { Plus, Search, Filter, Download, MoreHorizontal } from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { EmptyState } from '@/design-system/components/complex/EmptyState';
import { usePatients } from '@/hooks/usePatients';
import { usePatientStore, usePatientActions } from '@/stores/patientStore';
import { formatDate, calculateAge } from '@/lib/utils';
import { cn } from '@/design-system/components/utils';

interface PatientRowProps {
  patient: any;
  onSelect: (patient: any) => void;
  isSelected: boolean;
}

function PatientRow({ patient, onSelect, isSelected }: PatientRowProps) {
  return (
    <tr
      className={cn(
        'hover:bg-neutral-50 cursor-pointer transition-colors',
        isSelected && 'bg-primary-50'
      )}
      onClick={() => onSelect(patient)}
    >
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='flex items-center'>
          <div className='w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center'>
            <span className='text-primary-600 font-medium text-sm'>
              {patient.firstName[0]}
              {patient.lastName[0]}
            </span>
          </div>
          <div className='ml-4'>
            <div className='text-sm font-medium text-neutral-900'>
              {patient.firstName} {patient.lastName}
            </div>
            <div className='text-sm text-neutral-500'>{patient.email}</div>
          </div>
        </div>
      </td>
      <td className='px-6 py-4 whitespace-nowrap text-sm text-neutral-900'>
        {calculateAge(patient.dateOfBirth)} years
      </td>
      <td className='px-6 py-4 whitespace-nowrap text-sm text-neutral-500'>
        {patient.medicalInfo?.lastVisit ? formatDate(patient.medicalInfo.lastVisit) : 'No visit recorded'}
      </td>
      <td className='px-6 py-4 whitespace-nowrap'>
        <PatientStatusBadge status={patient.medicalInfo?.status || 'inactive'} size='sm' />
      </td>
      <td className='px-6 py-4 whitespace-nowrap text-sm text-neutral-500'>
        {patient.phone}
      </td>
      <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
        <Button
          variant='ghost'
          size='icon'
          onClick={(e) => {
            e.stopPropagation();
            // Handle actions menu
          }}
        >
          <MoreHorizontal className='w-4 h-4' />
        </Button>
      </td>
    </tr>
  );
}

function LoadingRow() {
  return (
    <tr className='animate-pulse'>
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='flex items-center'>
          <div className='w-10 h-10 bg-neutral-200 rounded-full'></div>
          <div className='ml-4 space-y-2'>
            <div className='h-4 bg-neutral-200 rounded w-32'></div>
            <div className='h-3 bg-neutral-200 rounded w-48'></div>
          </div>
        </div>
      </td>
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='h-4 bg-neutral-200 rounded w-16'></div>
      </td>
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='h-4 bg-neutral-200 rounded w-20'></div>
      </td>
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='h-6 bg-neutral-200 rounded-full w-16'></div>
      </td>
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='h-4 bg-neutral-200 rounded w-24'></div>
      </td>
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='h-8 bg-neutral-200 rounded w-8 ml-auto'></div>
      </td>
    </tr>
  );
}

export function PatientList() {
  const { data, isLoading, error } = usePatients();
  const searchQuery = usePatientStore((state) => state.searchQuery);
  const filters = usePatientStore((state) => state.filters);
  const selectedPatientIds = usePatientStore(
    (state) => state.selectedPatientIds
  );
  const viewMode = usePatientStore((state) => state.viewMode);

  const {
    setSearchQuery,
    setFilters,
    setPagination,
    togglePatientSelection,
    clearSelection
  } = usePatientActions();

  const handlePatientSelect = (patient: any) => {
    togglePatientSelection(patient.id);
  };

  const handleStatusFilter = (status: string) => {
    setFilters({ status });
  };

  if (error) {
    return (
      <div className='bg-white rounded-lg border border-neutral-200 shadow-sm'>
        <EmptyState
          variant='error'
          title='Error loading patients'
          description='There was a problem loading the patient data. Please try again.'
          action={{
            label: 'Retry',
            onClick: () => window.location.reload(),
            variant: 'primary'
          }}
        />
      </div>
    );
  }

  return (
    <div className='bg-white rounded-lg border border-neutral-200 shadow-sm'>
      {/* Header with search and filters */}
      <div className='p-6 border-b border-neutral-200'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
          <div className='flex items-center gap-4'>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder='Search patients by name, email, or phone...'
              className='w-full sm:w-80'
              loading={isLoading}
            />

            {/* Status Filter */}
            <div className='flex items-center gap-2'>
              <span className='text-sm text-neutral-700'>Status:</span>
              <select
                value={filters.status || 'all'}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className='text-sm border border-neutral-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500'
              >
                <option value='all'>All</option>
                <option value='active'>Active</option>
                <option value='inactive'>Inactive</option>
                <option value='critical'>Critical</option>
                <option value='pending'>Pending</option>
                <option value='discharged'>Discharged</option>
              </select>
            </div>
          </div>

          <div className='flex items-center gap-3'>
            <Button
              variant='outline'
              size='sm'
              leftIcon={<Download className='w-4 h-4' />}
            >
              Export
            </Button>
            <Button
              variant='primary'
              size='sm'
              leftIcon={<Plus className='w-4 h-4' />}
            >
              Add Patient
            </Button>
          </div>
        </div>

        {/* Selection info */}
        {selectedPatientIds.length > 0 && (
          <div className='mt-4 flex items-center gap-4'>
            <span className='text-sm text-neutral-600'>
              {selectedPatientIds.length} patient
              {selectedPatientIds.length === 1 ? '' : 's'} selected
            </span>
            <Button variant='outline' size='sm' onClick={clearSelection}>
              Clear selection
            </Button>
            <Button variant='outline' size='sm'>
              Bulk actions
            </Button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className='overflow-x-auto'>
        <table className='min-w-full divide-y divide-neutral-200'>
          <thead className='bg-neutral-50'>
            <tr>
              <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                Patient
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                Age
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                Last Visit
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                Status
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                Contact
              </th>
              <th className='px-6 py-3 relative'>
                <span className='sr-only'>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-neutral-200'>
            {isLoading ? (
              // Loading skeleton
              Array.from({ length: 10 }).map((_, index) => (
                <LoadingRow key={index} />
              ))
            ) : data?.data?.length ? (
              // Patient rows
              data.data.map((patient) => (
                <PatientRow
                  key={patient.id}
                  patient={patient}
                  onSelect={handlePatientSelect}
                  isSelected={selectedPatientIds.includes(patient.id)}
                />
              ))
            ) : (
              // Empty state
              <tr>
                <td colSpan={6} className='p-0'>
                  <EmptyState
                    variant={searchQuery ? 'search' : 'default'}
                    title={
                      searchQuery ? 'No patients found' : 'No patients yet'
                    }
                    description={
                      searchQuery
                        ? `No patients match "${searchQuery}". Try adjusting your search.`
                        : 'Get started by adding your first patient to the system.'
                    }
                    action={{
                      label: searchQuery ? 'Clear search' : 'Add Patient',
                      onClick: searchQuery
                        ? () => setSearchQuery('')
                        : () => console.log('Add patient'),
                      variant: 'primary'
                    }}
                    size='sm'
                  />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {data?.meta && (
        <div className='px-6 py-4 border-t border-neutral-200'>
          <div className='flex items-center justify-between'>
            <div className='text-sm text-neutral-700'>
              Showing {(data.meta.page - 1) * data.meta.limit + 1} to{' '}
              {Math.min(data.meta.page * data.meta.limit, data.meta.total)} of{' '}
              {data.meta.total} patients
            </div>
            <div className='flex items-center gap-2'>
              <Button
                variant='outline'
                size='sm'
                disabled={data.meta.page <= 1}
                onClick={() => setPagination({ page: data.meta.page - 1 })}
              >
                Previous
              </Button>
              <span className='text-sm text-neutral-600'>
                Page {data.meta.page} of {data.meta.totalPages}
              </span>
              <Button
                variant='outline'
                size='sm'
                disabled={data.meta.page >= data.meta.totalPages}
                onClick={() => setPagination({ page: data.meta.page + 1 })}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
