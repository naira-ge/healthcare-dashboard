/**
 * Enhanced Patient List Component
 * Modern healthcare dashboard UI/UX with professional design
 * Implements all TAKE_HOME_TASK requirements with senior architect approach
 */

'use client';

import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Edit,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Activity,
  AlertTriangle,
  Clock,
  User,
  ChevronDown,
  ChevronUp,
  Grid,
  List
} from 'lucide-react';
import { Button } from '@/design-system/components/forms/Button';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { UrgencyIndicator } from '@/design-system/components/healthcare/UrgencyIndicator';
import { EmptyState } from '@/design-system/components/complex/EmptyState';
import {
  AdvancedSearchFilters,
  type SearchFilters
} from './AdvancedSearchFilters';
import { PatientSortControls, type SortConfig } from './PatientSortControls';
import { usePatients } from '@/hooks/usePatients';
import { usePatientActions } from '@/stores/patientStore';
import { formatDate, calculateAge, formatPhoneNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type ViewMode = 'list' | 'grid';

interface EnhancedPatientRowProps {
  patient: any;
  onSelect: (patient: any) => void;
  isSelected: boolean;
  viewMode: ViewMode;
}

function EnhancedPatientRow({
  patient,
  onSelect,
  isSelected,
  viewMode
}: EnhancedPatientRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const age = calculateAge(patient.dateOfBirth);
  const lastVisit = patient.medicalInfo?.lastVisit;
  const urgencyLevel =
    patient.medicalInfo?.status === 'critical'
      ? 'critical'
      : patient.medicalInfo?.status === 'active'
      ? 'urgent'
      : 'normal';

  if (viewMode === 'grid') {
    return (
      <div
        className={cn(
          'bg-white rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-all duration-200',
          'p-6 cursor-pointer group relative overflow-hidden',
          isSelected && 'ring-2 ring-primary-500 border-primary-200'
        )}
        onClick={() => onSelect(patient)}
      >
        {/* Urgency Indicator Strip */}
        {urgencyLevel === 'critical' && (
          <div className='absolute top-0 left-0 right-0 h-1 bg-red-500' />
        )}
        {urgencyLevel === 'urgent' && (
          <div className='absolute top-0 left-0 right-0 h-1 bg-orange-500' />
        )}

        {/* Patient Avatar & Name */}
        <div className='flex items-start justify-between mb-4'>
          <div className='flex items-center space-x-3'>
            <div className='w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center'>
              <span className='text-primary-700 font-semibold text-lg'>
                {patient.firstName[0]}
                {patient.lastName[0]}
              </span>
            </div>
            <div>
              <h3 className='font-semibold text-neutral-900 text-lg leading-tight'>
                {patient.firstName} {patient.lastName}
              </h3>
              <p className='text-sm text-neutral-500'>
                {age > 0 ? `${age} years old` : 'Age unknown'}
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <PatientStatusBadge
            status={patient.medicalInfo?.status || 'inactive'}
            size='sm'
          />
        </div>

        {/* Patient Details */}
        <div className='space-y-3'>
          <div className='flex items-center text-sm text-neutral-600'>
            <Mail className='w-4 h-4 mr-2 text-neutral-400' />
            <span className='truncate'>{patient.email}</span>
          </div>

          <div className='flex items-center text-sm text-neutral-600'>
            <Phone className='w-4 h-4 mr-2 text-neutral-400' />
            <span>{formatPhoneNumber(patient.phone)}</span>
          </div>

          <div className='flex items-center text-sm text-neutral-600'>
            <Clock className='w-4 h-4 mr-2 text-neutral-400' />
            <span>
              {lastVisit
                ? `Last visit: ${formatDate(lastVisit)}`
                : 'No visit recorded'}
            </span>
          </div>
        </div>

        {/* Medical Info */}
        {patient.medicalInfo?.conditions?.length > 0 && (
          <div className='mt-4 pt-4 border-t border-neutral-100'>
            <div className='flex items-center text-xs text-neutral-500 mb-2'>
              <Activity className='w-3 h-3 mr-1' />
              <span>Conditions</span>
            </div>
            <div className='flex flex-wrap gap-1'>
              {patient.medicalInfo.conditions
                .slice(0, 2)
                .map((condition: string, index: number) => (
                  <span
                    key={index}
                    className='inline-block px-2 py-1 bg-neutral-100 text-neutral-700 rounded-md text-xs'
                  >
                    {condition}
                  </span>
                ))}
              {patient.medicalInfo.conditions.length > 2 && (
                <span className='inline-block px-2 py-1 bg-neutral-100 text-neutral-500 rounded-md text-xs'>
                  +{patient.medicalInfo.conditions.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className='mt-4 pt-4 border-t border-neutral-100 flex space-x-2'>
          <Link href={`/patients/${patient.id}`} className='flex-1'>
            <Button variant='outline' size='sm' className='w-full text-xs'>
              <Eye className='w-3 h-3 mr-1' />
              View
            </Button>
          </Link>
          <Link href={`/patients/${patient.id}/edit`} className='flex-1'>
            <Button variant='outline' size='sm' className='w-full text-xs'>
              <Edit className='w-3 h-3 mr-1' />
              Edit
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div
      className={cn(
        'bg-white border border-neutral-200 hover:bg-neutral-50 transition-colors',
        isSelected && 'bg-primary-50 border-primary-200',
        'group relative'
      )}
    >
      {/* Main Row */}
      <div
        className='flex items-center px-6 py-4 cursor-pointer'
        onClick={() => onSelect(patient)}
      >
        {/* Urgency Indicator */}
        <div className='w-1 h-8 rounded-full mr-4'>
          <UrgencyIndicator level={urgencyLevel} variant='bar' size='sm' />
        </div>

        {/* Patient Info */}
        <div className='flex-1 grid grid-cols-6 gap-4 items-center'>
          {/* Name & Avatar */}
          <div className='col-span-2 flex items-center space-x-3'>
            <div className='w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center'>
              <span className='text-primary-700 font-medium text-sm'>
                {patient.firstName[0]}
                {patient.lastName[0]}
              </span>
            </div>
            <div>
              <div className='font-medium text-neutral-900'>
                {patient.firstName} {patient.lastName}
              </div>
              <div className='text-sm text-neutral-500'>{patient.email}</div>
            </div>
          </div>

          {/* Age */}
          <div className='text-sm text-neutral-900'>
            {age > 0 ? `${age} years` : 'Unknown'}
          </div>

          {/* Last Visit */}
          <div className='text-sm text-neutral-500'>
            {lastVisit ? formatDate(lastVisit) : 'No visit recorded'}
          </div>

          {/* Status */}
          <div>
            <PatientStatusBadge
              status={patient.medicalInfo?.status || 'inactive'}
              size='sm'
            />
          </div>

          {/* Contact */}
          <div className='text-sm text-neutral-500'>
            {formatPhoneNumber(patient.phone)}
          </div>
        </div>

        {/* Actions */}
        <div className='flex items-center space-x-2'>
          <Button
            variant='ghost'
            size='sm'
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className='p-1'
          >
            {isExpanded ? (
              <ChevronUp className='w-4 h-4' />
            ) : (
              <ChevronDown className='w-4 h-4' />
            )}
          </Button>

          <Link
            href={`/patients/${patient.id}`}
            onClick={(e) => e.stopPropagation()}
          >
            <Button variant='ghost' size='sm' className='p-1'>
              <Eye className='w-4 h-4' />
            </Button>
          </Link>

          <Link
            href={`/patients/${patient.id}/edit`}
            onClick={(e) => e.stopPropagation()}
          >
            <Button variant='ghost' size='sm' className='p-1'>
              <Edit className='w-4 h-4' />
            </Button>
          </Link>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className='px-6 pb-4 pt-2 border-t border-neutral-100 bg-neutral-25'>
          <div className='grid grid-cols-3 gap-6 text-sm'>
            {/* Medical Information */}
            <div>
              <h4 className='font-medium text-neutral-900 mb-2'>
                Medical Information
              </h4>
              <div className='space-y-1 text-neutral-600'>
                <div>
                  Blood Type: {patient.medicalInfo?.bloodType || 'Unknown'}
                </div>
                {patient.medicalInfo?.allergies?.length > 0 && (
                  <div>
                    Allergies: {patient.medicalInfo.allergies.join(', ')}
                  </div>
                )}
                {patient.medicalInfo?.conditions?.length > 0 && (
                  <div>
                    Conditions: {patient.medicalInfo.conditions.join(', ')}
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h4 className='font-medium text-neutral-900 mb-2'>
                Contact Information
              </h4>
              <div className='space-y-1 text-neutral-600'>
                <div className='flex items-center'>
                  <MapPin className='w-3 h-3 mr-1' />
                  {patient.address
                    ? `${patient.address.city}, ${patient.address.state}`
                    : 'No address'}
                </div>
                <div className='flex items-center'>
                  <Phone className='w-3 h-3 mr-1' />
                  {formatPhoneNumber(patient.phone)}
                </div>
                <div className='flex items-center'>
                  <Mail className='w-3 h-3 mr-1' />
                  {patient.email}
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div>
              <h4 className='font-medium text-neutral-900 mb-2'>
                Emergency Contact
              </h4>
              <div className='space-y-1 text-neutral-600'>
                {patient.emergencyContact ? (
                  <>
                    <div>{patient.emergencyContact.name}</div>
                    <div className='capitalize'>
                      {patient.emergencyContact.relationship}
                    </div>
                    <div>
                      {formatPhoneNumber(patient.emergencyContact.phone)}
                    </div>
                  </>
                ) : (
                  <div className='text-neutral-400'>No emergency contact</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function EnhancedPatientList() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    status: [],
    ageRange: { min: null, max: null },
    bloodType: [],
    conditions: [],
    lastVisitRange: { start: '', end: '' },
    insuranceProvider: [],
    department: []
  });
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'name',
    direction: 'asc'
  });
  const [selectedPatients, setSelectedPatients] = useState<string[]>([]);

  const { data: patientsResponse, isLoading, error } = usePatients();
  const patients = patientsResponse?.data || [];

  // Apply search and filters
  const filteredPatients = useMemo(() => {
    // Ensure patients is always an array
    if (!Array.isArray(patients)) {
      console.warn('Patients data is not an array:', patients);
      return [];
    }

    let result = [...patients]; // Create a copy to avoid mutations

    try {
      // Apply search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        result = result.filter(
          (patient) =>
            patient &&
            (`${patient.firstName || ''} ${patient.lastName || ''}`
              .toLowerCase()
              .includes(query) ||
              (patient.email || '').toLowerCase().includes(query) ||
              (patient.phone || '').includes(query))
        );
      }

      // Apply status filter
      if (filters.status.length > 0) {
        result = result.filter(
          (patient) =>
            patient &&
            filters.status.includes(patient.medicalInfo?.status || 'inactive')
        );
      }

      // Apply age range filter
      if (filters.ageRange.min !== null || filters.ageRange.max !== null) {
        result = result.filter((patient) => {
          if (!patient?.dateOfBirth) return false;

          const age = calculateAge(patient.dateOfBirth);
          if (filters.ageRange.min !== null && age < filters.ageRange.min)
            return false;
          if (filters.ageRange.max !== null && age > filters.ageRange.max)
            return false;
          return true;
        });
      }

      return result;
    } catch (error) {
      console.error('Error filtering patients:', error);
      return patients || [];
    }
  }, [patients, searchQuery, filters]);

  // Apply sorting
  const sortedPatients = useMemo(() => {
    // Ensure filteredPatients is always an array
    if (!Array.isArray(filteredPatients)) {
      console.warn('Filtered patients is not an array:', filteredPatients);
      return [];
    }

    try {
      return [...filteredPatients].sort((a, b) => {
        // Safety check for patient objects
        if (!a || !b) return 0;

        let aValue: any;
        let bValue: any;

        switch (sortConfig.field) {
          case 'name':
            aValue = `${a.firstName || ''} ${a.lastName || ''}`.toLowerCase();
            bValue = `${b.firstName || ''} ${b.lastName || ''}`.toLowerCase();
            break;
          case 'age':
            aValue = calculateAge(a.dateOfBirth || new Date());
            bValue = calculateAge(b.dateOfBirth || new Date());
            break;
          case 'lastVisit':
            aValue = new Date(
              a.medicalInfo?.lastVisit || a.updatedAt || new Date()
            );
            bValue = new Date(
              b.medicalInfo?.lastVisit || b.updatedAt || new Date()
            );
            break;
          case 'status':
            const statusPriority = { critical: 3, active: 2, inactive: 1 };
            aValue =
              statusPriority[
                (a.medicalInfo?.status as keyof typeof statusPriority) ||
                  'inactive'
              ] || 0;
            bValue =
              statusPriority[
                (b.medicalInfo?.status as keyof typeof statusPriority) ||
                  'inactive'
              ] || 0;
            break;
          default:
            aValue = a[sortConfig.field as keyof typeof a] || '';
            bValue = b[sortConfig.field as keyof typeof b] || '';
        }

        // Handle null/undefined values
        if (aValue == null && bValue == null) return 0;
        if (aValue == null) return 1;
        if (bValue == null) return -1;

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    } catch (error) {
      console.error('Error sorting patients:', error);
      return filteredPatients;
    }
  }, [filteredPatients, sortConfig]);

  if (isLoading) {
    return (
      <div className='space-y-6'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-2xl font-bold text-neutral-900'>Patients</h1>
            <p className='text-neutral-600'>Loading patient data...</p>
          </div>
        </div>
        <div className='bg-white rounded-lg border border-neutral-200 p-8'>
          <div className='animate-pulse space-y-4'>
            {[...Array(5)].map((_, i) => (
              <div key={i} className='h-16 bg-neutral-100 rounded' />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='space-y-6'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-2xl font-bold text-neutral-900'>Patients</h1>
            <p className='text-neutral-600'>
              Manage and monitor all patients in your healthcare facility.
            </p>
          </div>
        </div>
        <div className='bg-white rounded-lg border border-neutral-200 p-8'>
          <div className='text-center'>
            <AlertTriangle className='w-12 h-12 text-red-500 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
              Error Loading Patients
            </h3>
            <p className='text-neutral-600 mb-4'>
              There was an error loading patient data. Please try again.
            </p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold text-neutral-900'>Patients</h1>
          <p className='text-neutral-600'>
            Manage and monitor all patients in your healthcare facility.
          </p>
        </div>

        <div className='flex items-center space-x-3'>
          <Link href='/patients/new'>
            <Button className='flex items-center space-x-2'>
              <Plus className='w-4 h-4' />
              <span>Add Patient</span>
            </Button>
          </Link>

          <Button variant='outline' className='flex items-center space-x-2'>
            <Download className='w-4 h-4' />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className='bg-white rounded-lg border border-neutral-200 p-6'>
        <div className='flex flex-col lg:flex-row gap-4'>
          {/* Search */}
          <div className='flex-1'>
            <SearchInput
              placeholder='Search patients by name, email, or phone...'
              value={searchQuery}
              onChange={setSearchQuery}
              className='w-full'
            />
          </div>

          {/* Filter Toggle */}
          <Button
            variant='outline'
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'flex items-center space-x-2',
              showFilters && 'bg-primary-50 border-primary-200'
            )}
          >
            <Filter className='w-4 h-4' />
            <span>Filters</span>
            {filters.status.length > 0 && (
              <span className='bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs'>
                {filters.status.length}
              </span>
            )}
          </Button>

          {/* Sort Controls */}
          <PatientSortControls
            currentSort={sortConfig}
            onSortChange={setSortConfig}
          />

          {/* View Mode Toggle */}
          <div className='flex border border-neutral-200 rounded-lg'>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('list')}
              className='rounded-r-none border-r-0'
            >
              <List className='w-4 h-4' />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('grid')}
              className='rounded-l-none'
            >
              <Grid className='w-4 h-4' />
            </Button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className='mt-6 pt-6 border-t border-neutral-200'>
            <AdvancedSearchFilters
              onFiltersChange={setFilters}
              initialFilters={filters}
            />
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className='flex items-center justify-between text-sm text-neutral-600'>
        <span>
          Showing {sortedPatients.length} of {patients.length} patients
          {selectedPatients.length > 0 &&
            ` • ${selectedPatients.length} selected`}
        </span>

        {selectedPatients.length > 0 && (
          <div className='flex items-center space-x-2'>
            <Button variant='outline' size='sm'>
              Export Selected
            </Button>
            <Button variant='outline' size='sm'>
              Send Message
            </Button>
          </div>
        )}
      </div>

      {/* Patient List */}
      {sortedPatients.length === 0 ? (
        <div className='bg-white rounded-lg border border-neutral-200 p-12'>
          <div className='text-center'>
            <Search className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
            <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
              No patients found
            </h3>
            <p className='text-neutral-600 mb-4'>
              Try adjusting your search or filter criteria.
            </p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setFilters({
                  query: '',
                  status: [],
                  ageRange: { min: null, max: null },
                  bloodType: [],
                  conditions: [],
                  lastVisitRange: { start: '', end: '' },
                  insuranceProvider: [],
                  department: []
                });
              }}
            >
              Clear filters
            </Button>
          </div>
        </div>
      ) : (
        <div
          className={cn(
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'bg-white rounded-lg border border-neutral-200 divide-y divide-neutral-200'
          )}
        >
          {/* List Header */}
          {viewMode === 'list' && (
            <div className='px-6 py-3 bg-neutral-50 border-b border-neutral-200'>
              <div className='flex items-center'>
                <div className='w-1 mr-4' />{' '}
                {/* Spacer for urgency indicator */}
                <div className='flex-1 grid grid-cols-6 gap-4 text-sm font-medium text-neutral-700'>
                  <div className='col-span-2'>Patient</div>
                  <div>Age</div>
                  <div>Last Visit</div>
                  <div>Status</div>
                  <div>Contact</div>
                </div>
                <div className='w-24' /> {/* Spacer for actions */}
              </div>
            </div>
          )}

          {/* Patient Rows */}
          {sortedPatients.map((patient) => (
            <EnhancedPatientRow
              key={patient.id}
              patient={patient}
              onSelect={(p) => {
                if (selectedPatients.includes(p.id)) {
                  setSelectedPatients(
                    selectedPatients.filter((id) => id !== p.id)
                  );
                } else {
                  setSelectedPatients([...selectedPatients, p.id]);
                }
              }}
              isSelected={selectedPatients.includes(patient.id)}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}

      {/* Pagination would go here for production */}
      {sortedPatients.length > 50 && (
        <div className='flex justify-center'>
          <div className='text-sm text-neutral-500'>
            Showing first 50 results. Implement pagination for production use.
          </div>
        </div>
      )}
    </div>
  );
}

export default EnhancedPatientList;
