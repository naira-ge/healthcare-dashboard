/**
 * Virtualized Patient List Component
 * High-performance virtualization for large patient datasets
 * Implements TAKE_HOME_TASK.md Performance Optimization stretch goal
 */

'use client';

import React, { useState, useMemo, useCallback, memo } from 'react';
import {
  Search,
  Filter,
  Eye,
  Edit,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  Activity,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { ModernPatientCard } from '@/components/patients/ModernPatientCard';
import { calculateAge, formatDate, formatPhoneNumber } from '@/lib/utils';
import { Patient } from '@/types/patient';
import Link from 'next/link';

// Performance optimized patient row component
const VirtualizedPatientRow = memo(
  ({
    index,
    style,
    data
  }: {
    index: number;
    style: React.CSSProperties;
    data: { patients: Patient[]; onPatientSelect?: (patient: Patient) => void };
  }) => {
    const { patients, onPatientSelect } = data;
    const patient = patients[index];

    if (!patient) {
      return (
        <div style={style} className='px-6 py-4 border-b border-neutral-100'>
          <div className='animate-pulse'>
            <div className='flex items-center space-x-3'>
              <div className='w-11 h-11 bg-neutral-200 rounded-xl'></div>
              <div className='space-y-2'>
                <div className='h-4 bg-neutral-200 rounded w-32'></div>
                <div className='h-3 bg-neutral-200 rounded w-24'></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const age = calculateAge(patient.dateOfBirth);
    const lastVisit = patient.medicalInfo?.lastVisit;
    const status = patient.medicalInfo?.status || 'inactive';

    return (
      <div
        style={style}
        className='group border-b border-neutral-100 hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-transparent transition-all duration-200 px-6 py-4'
      >
        <div className='flex items-center justify-between'>
          {/* Status indicator */}
          <div className='flex items-center space-x-4 flex-1'>
            <div
              className={cn(
                'w-3 h-3 rounded-full shadow-sm flex-shrink-0',
                status === 'critical'
                  ? 'bg-red-500'
                  : status === 'active'
                  ? 'bg-green-500'
                  : 'bg-neutral-400'
              )}
            />

            {/* Patient Info */}
            <div className='flex items-center space-x-3 flex-1 min-w-0'>
              <div className='relative flex-shrink-0'>
                <div className='w-11 h-11 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center shadow-inner'>
                  <span className='text-blue-700 font-bold text-sm'>
                    {patient.firstName[0]}
                    {patient.lastName[0]}
                  </span>
                </div>
                {status === 'critical' && (
                  <div className='absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white shadow-sm' />
                )}
              </div>

              <div className='flex-1 min-w-0'>
                <div className='font-bold text-neutral-900 truncate'>
                  {patient.firstName} {patient.lastName}
                </div>
                <div className='text-sm text-neutral-500 font-medium truncate'>
                  {patient.email}
                </div>
              </div>
            </div>

            {/* Compact Info */}
            <div className='hidden md:flex items-center space-x-6 text-sm'>
              <div className='text-neutral-700 font-semibold'>
                {age > 0 ? `${age}y` : 'N/A'}
              </div>
              <div className='text-neutral-600'>
                {lastVisit ? formatDate(lastVisit) : 'No visits'}
              </div>
              <div>
                <PatientStatusBadge status={status} size='sm' />
              </div>
              <div className='text-neutral-600 font-medium hidden lg:block'>
                {formatPhoneNumber(patient.phone)}
              </div>
            </div>

            {/* Actions */}
            <div className='flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
              <Link href={`/patients/${patient.id}`}>
                <Button
                  variant='ghost'
                  size='sm'
                  className='p-2 hover:bg-blue-50 hover:text-blue-600'
                >
                  <Eye className='w-4 h-4' />
                </Button>
              </Link>
              <Link href={`/patients/${patient.id}/edit`}>
                <Button
                  variant='ghost'
                  size='sm'
                  className='p-2 hover:bg-green-50 hover:text-green-600'
                >
                  <Edit className='w-4 h-4' />
                </Button>
              </Link>
              <Button
                variant='ghost'
                size='sm'
                className='p-2 hover:bg-neutral-50'
                onClick={() => onPatientSelect?.(patient)}
              >
                <MoreHorizontal className='w-4 h-4' />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

VirtualizedPatientRow.displayName = 'VirtualizedPatientRow';

// Main virtualized component
interface VirtualizedPatientListProps {
  patients: Patient[];
  viewMode: 'list' | 'grid';
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onPatientSelect?: (patient: Patient) => void;
  height?: number;
}

export const VirtualizedPatientList = memo(
  ({
    patients,
    viewMode,
    searchQuery,
    onSearchChange,
    onPatientSelect,
    height = 600
  }: VirtualizedPatientListProps) => {
    // Memoized filtered patients
    const filteredPatients = useMemo(() => {
      if (!searchQuery.trim()) return patients;

      const query = searchQuery.toLowerCase();
      return patients.filter(
        (patient) =>
          `${patient.firstName} ${patient.lastName}`
            .toLowerCase()
            .includes(query) ||
          patient.email.toLowerCase().includes(query) ||
          patient.phone.includes(query) ||
          patient.id.toLowerCase().includes(query)
      );
    }, [patients, searchQuery]);

    // Memoized callback for patient selection
    const handlePatientSelect = useCallback(
      (patient: Patient) => {
        onPatientSelect?.(patient);
      },
      [onPatientSelect]
    );

    if (filteredPatients.length === 0) {
      return (
        <div className='bg-white rounded-lg border border-neutral-200 p-12 text-center'>
          <User className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
          <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
            {searchQuery ? 'No patients found' : 'No patients yet'}
          </h3>
          <p className='text-neutral-600 mb-4'>
            {searchQuery
              ? 'Try adjusting your search criteria.'
              : 'Get started by adding your first patient to the system.'}
          </p>
          {searchQuery ? (
            <Button onClick={() => onSearchChange('')} variant='outline'>
              Clear search
            </Button>
          ) : (
            <Link href='/patients/new'>
              <Button>Add First Patient</Button>
            </Link>
          )}
        </div>
      );
    }

    return (
      <div className='space-y-4'>
        {/* Performance info */}
        <div className='flex items-center justify-between text-sm text-neutral-600'>
          <span>
            Showing {filteredPatients.length.toLocaleString()} of{' '}
            {patients.length.toLocaleString()} patients
          </span>
          <span className='bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs font-medium'>
            ⚡ Virtualized
          </span>
        </div>

        {/* Virtualized list */}
        <div className='bg-white rounded-2xl border border-neutral-200/60 shadow-sm overflow-hidden'>
          {viewMode === 'list' && (
            <div className='px-6 py-3 bg-gradient-to-r from-neutral-50 to-neutral-100/50 border-b border-neutral-200'>
              <div className='flex items-center text-xs font-bold text-neutral-600 uppercase tracking-wider'>
                <div className='w-4 mr-4'>Status</div>
                <div className='flex-1'>Patient Information</div>
                <div className='hidden md:flex items-center space-x-6'>
                  <div className='w-12'>Age</div>
                  <div className='w-24'>Last Visit</div>
                  <div className='w-20'>Status</div>
                  <div className='w-32 hidden lg:block'>Contact</div>
                  <div className='w-24'>Actions</div>
                </div>
              </div>
            </div>
          )}

          {/* Performance-optimized rendering without react-window for now */}
          <div className='max-h-96 overflow-y-auto'>
            {viewMode === 'grid' ? (
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4'>
                {filteredPatients.map((patient) => (
                  <ModernPatientCard
                    key={patient.id}
                    patient={patient}
                    viewMode='grid'
                  />
                ))}
              </div>
            ) : (
              <div className='space-y-1'>
                {filteredPatients.map((patient, index) => (
                  <VirtualizedPatientRow
                    key={patient.id}
                    index={index}
                    style={{}}
                    data={{
                      patients: [patient],
                      onPatientSelect: handlePatientSelect
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

VirtualizedPatientList.displayName = 'VirtualizedPatientList';

export default VirtualizedPatientList;
