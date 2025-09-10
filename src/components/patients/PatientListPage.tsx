/**
 * Patient List Page - TAKE_HOME_TASK.md Implementation
 * Focused patient list with search, filter, sorting, and pagination
 * Implements Part 2 requirements exactly as specified
 */

'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Plus,
  Download,
  Grid,
  List,
  SortAsc,
  SortDesc,
  Eye,
  Edit,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  User,
  Calendar,
  Activity,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { FilterControls } from '@/design-system/components/layout/FilterControls';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { UrgencyIndicator } from '@/design-system/components/healthcare/UrgencyIndicator';
import { ModernPatientCard } from './ModernPatientCard';
import { usePatients } from '@/hooks/usePatients';
import { calculateAge, formatDate, formatPhoneNumber } from '@/lib/utils';
import { Patient, PatientSummary } from '@/types/patient';
import { useGlobalSearch } from '@/context/GlobalSearchContext';
import Link from 'next/link';

// Types for sorting and filtering
type SortField = 'name' | 'age' | 'lastVisit' | 'status' | 'createdAt';
type SortDirection = 'asc' | 'desc';
type ViewMode = 'list' | 'grid';
type StatusFilter = 'all' | 'active' | 'inactive' | 'critical';

interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

// Status options for the enhanced select
const statusOptions = [
  { value: 'all', label: 'All Status', color: 'default' as const },
  { value: 'active', label: 'Active', color: 'green' as const },
  { value: 'inactive', label: 'Inactive', color: 'default' as const },
  { value: 'critical', label: 'Critical', color: 'red' as const }
];

// Patient Card Component (Grid View)
interface PatientCardProps {
  patient: PatientSummary;
}

function PatientCard({ patient }: PatientCardProps) {
  const age = patient.age;
  const lastVisit = patient.lastVisit;
  const status = patient.status;

  return (
    <div className='bg-white rounded-lg border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow'>
      {/* Patient Header */}
      <div className='flex items-start justify-between mb-4'>
        <div className='flex items-center space-x-3'>
          <div className='w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center'>
            <span className='text-primary-700 font-semibold text-lg'>
              {patient.firstName[0]}
              {patient.lastName[0]}
            </span>
          </div>
          <div>
            <h3 className='font-semibold text-neutral-900 text-lg'>
              {patient.firstName} {patient.lastName}
            </h3>
            <p className='text-sm text-neutral-500'>
              {age > 0 && !isNaN(age) ? `${age} years old` : 'Age unknown'}
            </p>
          </div>
        </div>
        <PatientStatusBadge status={status} size='sm' />
      </div>

      {/* Patient Details */}
      <div className='space-y-2 mb-4'>
        <div className='flex items-center text-sm text-neutral-600'>
          <Mail className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
          <span className='truncate'>{patient.email}</span>
        </div>
        <div className='flex items-center text-sm text-neutral-600'>
          <Phone className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
          <span>{formatPhoneNumber(patient.phone)}</span>
        </div>
        <div className='flex items-center text-sm text-neutral-600'>
          <Calendar className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
          <span>
            {lastVisit
              ? `Last visit: ${formatDate(lastVisit)}`
              : 'No visits recorded'}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className='flex space-x-2 pt-4 border-t border-neutral-100'>
        <Link href={`/patients/${patient.id}`} className='flex-1'>
          <Button variant='outline' size='sm' className='w-full'>
            <Eye className='w-4 h-4 mr-1' />
            View
          </Button>
        </Link>
        <Link href={`/patients/${patient.id}/edit`} className='flex-1'>
          <Button variant='outline' size='sm' className='w-full'>
            <Edit className='w-4 h-4 mr-1' />
            Edit
          </Button>
        </Link>
        <Button variant='ghost' size='sm' className='px-3'>
          <MoreHorizontal className='w-4 h-4' />
        </Button>
      </div>
    </div>
  );
}

// Patient Row Component (List View)
function PatientRow({ patient }: PatientCardProps) {
  const age = patient.age;
  const lastVisit = patient.lastVisit;
  const status = patient.status;
  const urgencyLevel =
    status === 'critical'
      ? 'critical'
      : status === 'active'
      ? 'urgent'
      : 'normal';

  return (
    <tr className='border-b border-neutral-100 hover:bg-neutral-25 transition-colors'>
      {/* Urgency Indicator */}
      <td className='px-6 py-4 w-4'>
        <UrgencyIndicator level={urgencyLevel} variant='dot' size='sm' />
      </td>

      {/* Patient Info */}
      <td className='px-6 py-4'>
        <div className='flex items-center space-x-3'>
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
      </td>

      {/* Age */}
      <td className='px-6 py-4 text-sm text-neutral-900'>
        {age > 0 && !isNaN(age) ? `${age} years` : 'Unknown'}
      </td>

      {/* Last Visit */}
      <td className='px-6 py-4 text-sm text-neutral-600'>
        {lastVisit ? formatDate(lastVisit) : 'No visits'}
      </td>

      {/* Status */}
      <td className='px-6 py-4'>
        <PatientStatusBadge status={status} size='sm' />
      </td>

      {/* Contact */}
      <td className='px-6 py-4 text-sm text-neutral-600'>
        {formatPhoneNumber(patient.phone)}
      </td>

      {/* Actions */}
      <td className='px-6 py-4'>
        <div className='flex items-center space-x-1'>
          <Link href={`/patients/${patient.id}`}>
            <Button variant='ghost' size='sm' className='p-1'>
              <Eye className='w-4 h-4' />
            </Button>
          </Link>
          <Link href={`/patients/${patient.id}/edit`}>
            <Button variant='ghost' size='sm' className='p-1'>
              <Edit className='w-4 h-4' />
            </Button>
          </Link>
          <Button variant='ghost' size='sm' className='p-1'>
            <MoreHorizontal className='w-4 h-4' />
          </Button>
        </div>
      </td>
    </tr>
  );
}

// Sort Header Component
interface SortHeaderProps {
  field: SortField;
  label: string;
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
}

function SortHeader({ field, label, sortConfig, onSort }: SortHeaderProps) {
  const isActive = sortConfig.field === field;
  const direction = isActive ? sortConfig.direction : 'asc';

  return (
    <th
      className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider cursor-pointer hover:text-neutral-800 transition-all duration-200 hover:bg-blue-50/50'
      onClick={() => onSort(field)}
    >
      <div className='flex items-center space-x-1'>
        <span className={cn(isActive && 'text-blue-700')}>{label}</span>
        {isActive ? (
          direction === 'asc' ? (
            <SortAsc className='w-4 h-4 text-blue-600' />
          ) : (
            <SortDesc className='w-4 h-4 text-blue-600' />
          )
        ) : (
          <div className='w-4 h-4 opacity-30'>
            <SortAsc className='w-4 h-4' />
          </div>
        )}
      </div>
    </th>
  );
}

// Pagination Component
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage: number;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage
}: PaginationProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className='flex items-center justify-between px-6 py-3 bg-white border-t border-neutral-200'>
      <div className='text-sm text-neutral-500'>
        Showing {startItem} to {endItem} of {totalItems} patients
      </div>
      <div className='flex items-center space-x-2'>
        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='px-3'
        >
          <ChevronLeft className='w-4 h-4' />
        </Button>

        {/* Page Numbers */}
        <div className='flex items-center space-x-1'>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const page = i + 1;
            return (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'ghost'}
                size='sm'
                onClick={() => onPageChange(page)}
                className='px-3'
              >
                {page}
              </Button>
            );
          })}
          {totalPages > 5 && (
            <>
              <span className='text-neutral-400'>...</span>
              <Button
                variant={currentPage === totalPages ? 'default' : 'ghost'}
                size='sm'
                onClick={() => onPageChange(totalPages)}
                className='px-3'
              >
                {totalPages}
              </Button>
            </>
          )}
        </div>

        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='px-3'
        >
          <ChevronRight className='w-4 h-4' />
        </Button>
      </div>
    </div>
  );
}

// Main Patient List Page Component
export function PatientListPage() {
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'name',
    direction: 'asc'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const { data: patientsResponse, isLoading, error } = usePatients();
  const patients = patientsResponse?.data || [];
  const { searchQuery: globalSearchQuery } = useGlobalSearch();

  // Use global search query if available, otherwise use local search
  const searchQuery = globalSearchQuery || localSearchQuery;

  // Check for global search query from header navigation
  React.useEffect(() => {
    const globalQuery = sessionStorage.getItem('globalSearchQuery');
    if (globalQuery) {
      setLocalSearchQuery(globalQuery);
      sessionStorage.removeItem('globalSearchQuery');
    }
  }, []);

  // Apply search and filtering
  const filteredPatients = useMemo(() => {
    let result = patients;

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (patient) =>
          `${patient.firstName} ${patient.lastName}`
            .toLowerCase()
            .includes(query) ||
          patient.email.toLowerCase().includes(query) ||
          patient.phone.includes(query)
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(
        (patient) =>
          (patient.medicalInfo?.status || 'inactive') === statusFilter
      );
    }

    return result;
  }, [patients, searchQuery, statusFilter]);

  // Apply sorting
  const sortedPatients = useMemo(() => {
    return [...filteredPatients].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortConfig.field) {
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase();
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase();
          break;
        case 'age':
          aValue = a.age;
          bValue = b.age;
          break;
        case 'lastVisit':
          aValue = new Date(a.lastVisit);
          bValue = new Date(b.lastVisit);
          break;
        case 'status':
          const statusPriority = { critical: 3, active: 2, inactive: 1 };
          aValue = statusPriority[a.status as keyof typeof statusPriority];
          bValue = statusPriority[b.status as keyof typeof statusPriority];
          break;
        case 'createdAt':
          aValue = new Date(a.lastVisit); // PatientSummary doesn't have createdAt, use lastVisit
          bValue = new Date(b.lastVisit);
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredPatients, sortConfig]);

  // Apply pagination
  const totalPages = Math.ceil(sortedPatients.length / itemsPerPage);
  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedPatients.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedPatients, currentPage, itemsPerPage]);

  // Handle sorting
  const handleSort = (field: SortField) => {
    setSortConfig((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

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
            <Activity className='w-12 h-12 text-red-500 mx-auto mb-4' />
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
      <div className='bg-white rounded-2xl border border-neutral-200 shadow-sm p-6'>
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
          <div>
            <h1 className='text-3xl font-bold text-neutral-900'>
              Patient Management
            </h1>
            <p className='text-neutral-600 font-medium mt-1'>
              Manage and monitor all patients in your healthcare facility
            </p>
            <div className='flex items-center space-x-6 mt-4'>
              <div className='flex items-center space-x-2'>
                <div className='w-3 h-3 bg-green-500 rounded-full'></div>
                <span className='text-sm font-semibold text-neutral-700'>
                  {patients.length} Total Patients
                </span>
              </div>
              <div className='flex items-center space-x-2'>
                <div className='w-3 h-3 bg-blue-500 rounded-full'></div>
                <span className='text-sm font-semibold text-neutral-700'>
                  {filteredPatients.length} Showing
                </span>
              </div>
            </div>
          </div>

          <div className='flex items-center space-x-3'>
            <Link href='/patients/new'>
              <Button className='inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 font-semibold px-4 py-2 h-auto'>
                <Plus className='w-4 h-4 flex-shrink-0' />
                <span className='whitespace-nowrap'>Add Patient</span>
              </Button>
            </Link>

            <Button
              variant='outline'
              className='inline-flex items-center gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold px-4 py-2 h-auto'
            >
              <Download className='w-4 h-4 flex-shrink-0' />
              <span className='whitespace-nowrap'>Export</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className='bg-white rounded-xl border border-neutral-200 shadow-sm p-4'>
        <div className='flex items-center gap-4'>
          {/* Search */}
          <div className='flex-1'>
            <SearchInput
              placeholder='Search patients by name, email, phone, or ID...'
              value={localSearchQuery}
              onChange={setLocalSearchQuery}
              className='w-full'
            />
          </div>

          {/* Status Filter */}
          <EnhancedSelect
            value={
              statusOptions.find((option) => option.value === statusFilter) ||
              null
            }
            onChange={(selectedOption) => {
              if (selectedOption && !Array.isArray(selectedOption)) {
                setStatusFilter(selectedOption.value as StatusFilter);
              }
            }}
            options={statusOptions}
            placeholder='All Status'
            size='md'
            variant='default'
            isSearchable={false}
            isClearable={false}
            className='min-w-[140px]'
          />

          {/* View Mode Toggle */}
          <div className='flex bg-neutral-100 rounded-lg p-1'>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('list')}
              className={cn(
                'px-3 py-2 rounded-md transition-all duration-200',
                viewMode === 'list'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              )}
            >
              <List className='w-4 h-4' />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('grid')}
              className={cn(
                'px-3 py-2 rounded-md transition-all duration-200',
                viewMode === 'grid'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              )}
            >
              <Grid className='w-4 h-4' />
            </Button>
          </div>
        </div>
      </div>

      {/* Patient List/Grid */}
      {sortedPatients.length === 0 ? (
        <div className='bg-white rounded-lg border border-neutral-200 p-12 text-center'>
          <User className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
          <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
            {searchQuery || statusFilter !== 'all'
              ? 'No patients found'
              : 'No patients yet'}
          </h3>
          <p className='text-neutral-600 mb-4'>
            {searchQuery || statusFilter !== 'all'
              ? 'Try adjusting your search criteria or filters.'
              : 'Get started by adding your first patient to the system.'}
          </p>
          {searchQuery || statusFilter !== 'all' ? (
            <Button
              onClick={() => {
                setLocalSearchQuery('');
                setStatusFilter('all');
              }}
              variant='outline'
            >
              Clear filters
            </Button>
          ) : (
            <Link href='/patients/new'>
              <Button>
                <Plus className='w-4 h-4 mr-2' />
                Add First Patient
              </Button>
            </Link>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {paginatedPatients.map((patient) => (
              <ModernPatientCard
                key={patient.id}
                patient={patient}
                viewMode='grid'
              />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={sortedPatients.length}
              itemsPerPage={itemsPerPage}
            />
          )}
        </>
      ) : (
        <div className='bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden'>
          <table className='min-w-full divide-y divide-neutral-200'>
            <thead className='bg-neutral-50'>
              <tr>
                <th className='px-6 py-4 text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider w-4'>
                  Status
                </th>
                <SortHeader
                  field='name'
                  label='Patient'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='age'
                  label='Age'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='lastVisit'
                  label='Last Visit'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='status'
                  label='Status'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <th className='px-6 py-4 text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider'>
                  Contact
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-neutral-100'>
              {paginatedPatients.map((patient) => (
                <ModernPatientCard
                  key={patient.id}
                  patient={patient}
                  viewMode='list'
                />
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={sortedPatients.length}
              itemsPerPage={itemsPerPage}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default PatientListPage;
