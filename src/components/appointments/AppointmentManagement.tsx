/**
 * Modern Appointment Management Component
 * Follows sophisticated healthcare UI design patterns
 * Implements TAKE_HOME_TASK.md requirements with enhanced visual appeal
 */

'use client';

import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Clock,
  Plus,
  Download,
  Search,
  Grid,
  List,
  Eye,
  Edit,
  MoreHorizontal,
  User,
  Phone,
  Mail,
  Activity,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { cn, formatDate, formatTime } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { Badge } from '@/design-system/components/data-display/Badge';

// Helper functions
function getStatusBarColor(status: Appointment['status']): string {
  switch (status) {
    case 'in-progress':
      return 'bg-gradient-to-r from-orange-500 to-red-500';
    case 'confirmed':
      return 'bg-gradient-to-r from-green-500 to-emerald-500';
    case 'scheduled':
      return 'bg-gradient-to-r from-blue-500 to-indigo-500';
    case 'completed':
      return 'bg-gradient-to-r from-emerald-500 to-green-500';
    case 'cancelled':
      return 'bg-gradient-to-r from-red-500 to-pink-500';
    default:
      return 'bg-gradient-to-r from-neutral-300 to-neutral-400';
  }
}

function getStatusIndicatorColor(status: Appointment['status']): string {
  switch (status) {
    case 'in-progress':
      return 'bg-orange-500';
    case 'confirmed':
      return 'bg-green-500';
    case 'scheduled':
      return 'bg-blue-500';
    case 'completed':
      return 'bg-emerald-500';
    case 'cancelled':
      return 'bg-red-500';
    default:
      return 'bg-neutral-400';
  }
}

function getStatusVariant(
  status: Appointment['status']
):
  | 'info'
  | 'warning'
  | 'success'
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'neutral' {
  switch (status) {
    case 'confirmed':
      return 'success';
    case 'in-progress':
      return 'warning';
    case 'completed':
      return 'primary';
    case 'cancelled':
      return 'danger';
    case 'no-show':
      return 'secondary';
    default:
      return 'info';
  }
}

function getEmptyStateTitle(
  searchQuery: string,
  statusFilter: StatusFilter
): string {
  return searchQuery || statusFilter !== 'all'
    ? 'No appointments found'
    : 'No appointments scheduled';
}

function getEmptyStateMessage(
  searchQuery: string,
  statusFilter: StatusFilter
): string {
  return searchQuery || statusFilter !== 'all'
    ? 'Try adjusting your search criteria or filters.'
    : 'Get started by scheduling your first appointment.';
}

// Mock appointment data structure
interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorName: string;
  department: string;
  dateTime: string;
  duration: number; // in minutes
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  status:
    | 'scheduled'
    | 'confirmed'
    | 'in-progress'
    | 'completed'
    | 'cancelled'
    | 'no-show';
  reason: string;
  notes?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isVirtual: boolean;
  createdAt: string;
  updatedAt: string;
}

// Mock appointments data
const mockAppointments: Appointment[] = [
  {
    id: 'apt-001',
    patientName: 'Sarah Johnson',
    patientEmail: 'sarah.johnson@email.com',
    patientPhone: '+1 (555) 123-4567',
    doctorName: 'Dr. Michael Chen',
    department: 'Cardiology',
    dateTime: '2024-12-10T09:00:00Z',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Routine cardiac checkup',
    priority: 'medium',
    isVirtual: false,
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-05T14:30:00Z'
  },
  {
    id: 'apt-002',
    patientName: 'Robert Williams',
    patientEmail: 'robert.williams@email.com',
    patientPhone: '+1 (555) 234-5678',
    doctorName: 'Dr. Lisa Park',
    department: 'Emergency',
    dateTime: '2024-12-10T14:30:00Z',
    duration: 45,
    type: 'emergency',
    status: 'in-progress',
    reason: 'Acute chest pain',
    priority: 'urgent',
    isVirtual: false,
    createdAt: '2024-12-10T13:00:00Z',
    updatedAt: '2024-12-10T14:00:00Z'
  },
  {
    id: 'apt-003',
    patientName: 'Emily Davis',
    patientEmail: 'emily.davis@email.com',
    patientPhone: '+1 (555) 345-6789',
    doctorName: 'Dr. James Wilson',
    department: 'General Medicine',
    dateTime: '2024-12-11T11:00:00Z',
    duration: 20,
    type: 'follow-up',
    status: 'scheduled',
    reason: 'Follow-up on blood pressure medication',
    priority: 'low',
    isVirtual: true,
    createdAt: '2024-12-02T16:45:00Z',
    updatedAt: '2024-12-08T09:15:00Z'
  },
  {
    id: 'apt-004',
    patientName: 'Michael Brown',
    patientEmail: 'michael.brown@email.com',
    patientPhone: '+1 (555) 456-7890',
    doctorName: 'Dr. Anna Rodriguez',
    department: 'Orthopedics',
    dateTime: '2024-12-12T15:00:00Z',
    duration: 60,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Knee injury assessment',
    priority: 'high',
    isVirtual: false,
    createdAt: '2024-12-03T11:20:00Z',
    updatedAt: '2024-12-07T13:45:00Z'
  }
];

// Types for sorting and filtering
type SortField =
  | 'patientName'
  | 'dateTime'
  | 'doctorName'
  | 'department'
  | 'status'
  | 'priority';
type SortDirection = 'asc' | 'desc';
type ViewMode = 'list' | 'grid';
type StatusFilter =
  | 'all'
  | 'scheduled'
  | 'confirmed'
  | 'in-progress'
  | 'completed'
  | 'cancelled';

// Options for EnhancedSelect
const statusOptions = [
  { value: 'all', label: 'All Status', color: 'default' as const },
  { value: 'scheduled', label: 'Scheduled', color: 'blue' as const },
  { value: 'confirmed', label: 'Confirmed', color: 'green' as const },
  { value: 'in-progress', label: 'In Progress', color: 'orange' as const },
  { value: 'completed', label: 'Completed', color: 'emerald' as const },
  { value: 'cancelled', label: 'Cancelled', color: 'red' as const }
];

interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

// Status badge component
function AppointmentStatusBadge({ status }: { status: Appointment['status'] }) {
  const variants = {
    scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
    confirmed: 'bg-green-50 text-green-700 border-green-200',
    'in-progress': 'bg-orange-50 text-orange-700 border-orange-200',
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    cancelled: 'bg-red-50 text-red-700 border-red-200',
    'no-show': 'bg-neutral-50 text-neutral-700 border-neutral-200'
  };

  return (
    <Badge className={cn('font-semibold', variants[status])}>
      {status.replace('-', ' ')}
    </Badge>
  );
}

// Priority indicator component
function PriorityIndicator({
  priority
}: {
  priority: Appointment['priority'];
}) {
  const variants = {
    low: 'w-3 h-3 bg-green-400 rounded-full',
    medium: 'w-3 h-3 bg-yellow-400 rounded-full',
    high: 'w-3 h-3 bg-orange-500 rounded-full',
    urgent: 'w-3 h-3 bg-red-500 rounded-full animate-pulse'
  };

  return <div className={variants[priority]} title={`${priority} priority`} />;
}

// Modern appointment card component
function ModernAppointmentCard({
  appointment,
  viewMode
}: {
  appointment: Appointment;
  viewMode: ViewMode;
}) {
  const appointmentDateTime = new Date(appointment.dateTime);
  const isToday =
    appointmentDateTime.toDateString() === new Date().toDateString();

  if (viewMode === 'grid') {
    // Extract patient initials
    const patientInitials = appointment.patientName
      .split(' ')
      .map((name) => name[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    return (
      <div className='group bg-white rounded-2xl border border-neutral-200/60 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden relative'>
        {/* Status indicator bar */}
        <div
          className={cn(
            'absolute top-0 left-0 right-0 h-1',
            appointment.status === 'confirmed'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
              : appointment.status === 'in-progress'
              ? 'bg-gradient-to-r from-orange-500 to-red-500'
              : appointment.status === 'completed'
              ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
              : 'bg-gradient-to-r from-neutral-300 to-neutral-400'
          )}
        />

        <div className='p-6'>
          {/* Header */}
          <div className='flex items-start justify-between mb-4'>
            <div className='flex items-center space-x-3'>
              <div className='relative'>
                <div className='w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center shadow-inner'>
                  <span className='text-blue-700 font-bold text-lg'>
                    {patientInitials}
                  </span>
                </div>
                {appointment.priority === 'urgent' && (
                  <div className='absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-sm' />
                )}
              </div>
              <div>
                <h3 className='font-bold text-neutral-900 text-lg leading-tight'>
                  {appointment.patientName}
                </h3>
                <p className='text-sm text-neutral-500 font-medium'>
                  {formatDate(appointmentDateTime)} at{' '}
                  {formatTime(appointmentDateTime)}
                </p>
              </div>
            </div>
            <Badge
              variant={getStatusVariant(appointment.status)}
              className='font-semibold text-xs'
            >
              {appointment.status.replace('-', ' ').toUpperCase()}
            </Badge>
          </div>

          {/* Info sections - matching patient card structure */}
          <div className='grid grid-cols-2 gap-3 mb-4'>
            <div className='bg-blue-50/50 rounded-xl p-3 border border-blue-100/30'>
              <div className='flex items-center space-x-2 mb-1'>
                <Clock className='w-4 h-4 text-blue-600' />
                <span className='text-xs font-bold text-blue-700 uppercase tracking-wide'>
                  Duration
                </span>
              </div>
              <p className='text-sm font-bold text-neutral-800'>
                {appointment.duration} min
              </p>
            </div>
            <div className='bg-green-50/50 rounded-xl p-3 border border-green-100/30'>
              <div className='flex items-center space-x-2 mb-1'>
                <Activity className='w-4 h-4 text-green-600' />
                <span className='text-xs font-bold text-green-700 uppercase tracking-wide'>
                  Type
                </span>
              </div>
              <p className='text-sm font-bold text-neutral-800 capitalize'>
                {appointment.type}
              </p>
            </div>
          </div>

          {/* Doctor & Department */}
          <div className='bg-neutral-50/50 rounded-xl p-3 border border-neutral-200/30 mb-4'>
            <div className='flex items-center space-x-2 mb-1'>
              <User className='w-4 h-4 text-neutral-600' />
              <span className='text-xs font-bold text-neutral-700 uppercase tracking-wide'>
                Provider
              </span>
            </div>
            <p className='text-sm font-bold text-neutral-800'>
              Dr. {appointment.doctorName}
            </p>
            <p className='text-xs text-neutral-600'>{appointment.department}</p>
          </div>

          {/* Contact info */}
          <div className='space-y-2 mb-4'>
            <div className='flex items-center space-x-2 text-sm text-neutral-600'>
              <Mail className='w-4 h-4' />
              <span className='truncate'>{appointment.patientEmail}</span>
            </div>
            <div className='flex items-center space-x-2 text-sm text-neutral-600'>
              <Phone className='w-4 h-4' />
              <span>{appointment.patientPhone}</span>
            </div>
            {appointment.isVirtual && (
              <div className='flex items-center space-x-2 text-sm text-neutral-600'>
                <Activity className='w-4 h-4' />
                <span>Virtual Meeting</span>
              </div>
            )}
          </div>

          {/* Actions - matching patient card style */}
          <div className='flex space-x-2'>
            <Button
              variant='secondary'
              size='sm'
              className='flex-1 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300'
            >
              <Eye className='w-4 h-4 mr-2' />
              View
            </Button>
            <Button
              variant='secondary'
              size='sm'
              className='flex-1 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300'
            >
              <Edit className='w-4 h-4 mr-2' />
              Edit
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='px-3 hover:bg-neutral-100 hover:shadow-md rounded-xl transition-all duration-300'
            >
              <MoreHorizontal className='w-4 h-4' />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // List view - modern table row
  return (
    <tr className='group border-b border-neutral-100 hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-transparent transition-all duration-200'>
      {/* Priority indicator */}
      <td className='px-6 py-4 w-4'>
        <div
          className={cn(
            'w-3 h-3 rounded-full shadow-sm',
            getStatusIndicatorColor(appointment.status)
          )}
        />
      </td>

      {/* Patient Info */}
      <td className='px-6 py-4'>
        <div className='flex items-center space-x-3'>
          <div className='w-11 h-11 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center shadow-inner'>
            <User className='w-5 h-5 text-indigo-600' />
          </div>
          <div>
            <div className='font-bold text-neutral-900'>
              {appointment.patientName}
            </div>
            <div className='text-sm text-neutral-500 font-medium'>
              {appointment.patientEmail}
            </div>
          </div>
        </div>
      </td>

      {/* Doctor & Department */}
      <td className='px-6 py-4'>
        <div className='font-semibold text-neutral-800'>
          {appointment.doctorName}
        </div>
        <div className='text-sm text-neutral-500'>{appointment.department}</div>
      </td>

      {/* Date & Time */}
      <td className='px-6 py-4'>
        <div className='font-semibold text-neutral-800'>
          {isToday ? 'Today' : formatDate(appointmentDateTime)}
        </div>
        <div className='text-sm text-neutral-500'>
          {formatTime(appointmentDateTime)}
        </div>
      </td>

      {/* Type & Duration */}
      <td className='px-6 py-4'>
        <div className='font-medium text-neutral-700 capitalize'>
          {appointment.type}
        </div>
        <div className='text-sm text-neutral-500'>
          {appointment.duration} min
        </div>
      </td>

      {/* Status */}
      <td className='px-6 py-4'>
        <AppointmentStatusBadge status={appointment.status} />
        {appointment.isVirtual && (
          <div className='mt-1'>
            <Badge
              variant='secondary'
              className='text-xs bg-indigo-50 text-indigo-600 border-indigo-200'
            >
              Virtual
            </Badge>
          </div>
        )}
      </td>

      {/* Actions */}
      <td className='px-6 py-4'>
        <div className='flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
          <Button
            variant='ghost'
            size='sm'
            className='p-2 hover:bg-blue-50 hover:text-blue-600'
          >
            <Eye className='w-4 h-4' />
          </Button>
          <Button
            variant='ghost'
            size='sm'
            className='p-2 hover:bg-green-50 hover:text-green-600'
          >
            <Edit className='w-4 h-4' />
          </Button>
          <Button variant='ghost' size='sm' className='p-2 hover:bg-neutral-50'>
            <MoreHorizontal className='w-4 h-4' />
          </Button>
        </div>
      </td>
    </tr>
  );
}

// Sort header component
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

// Main component
export function AppointmentManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'dateTime',
    direction: 'asc'
  });

  const appointments = mockAppointments;

  // Filter and sort appointments
  const filteredAndSortedAppointments = useMemo(() => {
    let result = [...appointments];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (appointment) =>
          appointment.patientName.toLowerCase().includes(query) ||
          appointment.doctorName.toLowerCase().includes(query) ||
          appointment.department.toLowerCase().includes(query) ||
          appointment.reason.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(
        (appointment) => appointment.status === statusFilter
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortConfig.field) {
        case 'patientName':
          aValue = a.patientName.toLowerCase();
          bValue = b.patientName.toLowerCase();
          break;
        case 'dateTime':
          aValue = new Date(a.dateTime);
          bValue = new Date(b.dateTime);
          break;
        case 'doctorName':
          aValue = a.doctorName.toLowerCase();
          bValue = b.doctorName.toLowerCase();
          break;
        case 'department':
          aValue = a.department.toLowerCase();
          bValue = b.department.toLowerCase();
          break;
        case 'status': {
          const statusPriority = {
            'in-progress': 5,
            confirmed: 4,
            scheduled: 3,
            completed: 2,
            cancelled: 1,
            'no-show': 0
          };
          aValue = statusPriority[a.status];
          bValue = statusPriority[b.status];
          break;
        }
        case 'priority': {
          const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
          aValue = priorityOrder[a.priority];
          bValue = priorityOrder[b.priority];
          break;
        }
        default:
          return 0;
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [appointments, searchQuery, statusFilter, sortConfig]);

  const handleSort = (field: SortField) => {
    setSortConfig((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='bg-gradient-to-r from-white via-indigo-50/30 to-white rounded-2xl border border-indigo-100/50 p-6 shadow-sm'>
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
          <div>
            <h1 className='text-3xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-transparent'>
              Appointment Management
            </h1>
            <p className='text-neutral-600 font-medium mt-1'>
              Comprehensive appointment scheduling and management system
            </p>
            <div className='flex items-center space-x-4 mt-3'>
              <div className='flex items-center space-x-2'>
                <div className='w-2 h-2 bg-indigo-500 rounded-full animate-pulse'></div>
                <span className='text-sm font-medium text-neutral-600'>
                  {appointments.length} Total Appointments
                </span>
              </div>
              <div className='flex items-center space-x-2'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <span className='text-sm font-medium text-neutral-600'>
                  {filteredAndSortedAppointments.length} Showing
                </span>
              </div>
            </div>
          </div>

          <div className='flex items-center space-x-3'>
            <Button className='flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/25 font-semibold'>
              <Plus className='w-4 h-4' />
              <span>New Appointment</span>
            </Button>

            <Button
              variant='secondary'
              className='flex items-center space-x-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold'
            >
              <Download className='w-4 h-4' />
              <span>Export</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className='bg-white rounded-2xl border border-neutral-200/60 shadow-sm p-6'>
        <div className='flex flex-col lg:flex-row gap-4'>
          {/* Search */}
          <div className='flex-1'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400' />
              <SearchInput
                placeholder='Search appointments by patient, doctor, department, or reason...'
                value={searchQuery}
                onChange={setSearchQuery}
                className='w-full pl-11 bg-gradient-to-r from-neutral-50 to-white border-neutral-200 focus:border-indigo-400 focus:ring-indigo-400/20 font-medium rounded-xl h-12 shadow-inner'
              />
            </div>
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
            variant='default'
            size='md'
            isSearchable={false}
            isClearable={false}
            className='min-w-[140px]'
          />

          {/* Enhanced View Mode Toggle */}
          <div className='flex bg-gradient-to-r from-neutral-100 to-neutral-50 rounded-xl p-1.5 shadow-inner border border-neutral-200'>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('list')}
              className={cn(
                'rounded-lg font-bold tracking-wide transition-all duration-300 transform',
                viewMode === 'list'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg font-extrabold scale-105'
                  : 'text-neutral-700 hover:text-neutral-900 hover:bg-white/80 font-semibold'
              )}
            >
              <List className='w-4 h-4' />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'ghost'}
              size='sm'
              onClick={() => setViewMode('grid')}
              className={cn(
                'rounded-lg font-bold tracking-wide transition-all duration-300 transform',
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg font-extrabold scale-105'
                  : 'text-neutral-700 hover:text-neutral-900 hover:bg-white/80 font-semibold'
              )}
            >
              <Grid className='w-4 h-4' />
            </Button>
          </div>
        </div>
      </div>

      {/* Appointments List/Grid */}
      {filteredAndSortedAppointments.length === 0 ? (
        <div className='bg-white rounded-lg border border-neutral-200 p-12 text-center'>
          <Calendar className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
          <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
            {getEmptyStateTitle(searchQuery, statusFilter)}
          </h3>
          <p className='text-neutral-600 mb-4'>
            {getEmptyStateMessage(searchQuery, statusFilter)}
          </p>
          {searchQuery || statusFilter !== 'all' ? (
            <Button
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
              variant='secondary'
            >
              Clear filters
            </Button>
          ) : (
            <Button>
              <Plus className='w-4 h-4 mr-2' />
              Schedule Appointment
            </Button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {filteredAndSortedAppointments.map((appointment) => (
            <ModernAppointmentCard
              key={appointment.id}
              appointment={appointment}
              viewMode='grid'
            />
          ))}
        </div>
      ) : (
        <div className='bg-white rounded-2xl border border-neutral-200/60 shadow-sm overflow-hidden'>
          <table className='min-w-full divide-y divide-neutral-200'>
            <thead className='bg-gradient-to-r from-neutral-50 to-neutral-100/50'>
              <tr>
                <th className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider w-4'>
                  Priority
                </th>
                <SortHeader
                  field='patientName'
                  label='Patient'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='doctorName'
                  label='Doctor & Department'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='dateTime'
                  label='Date & Time'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <th className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider'>
                  Type & Duration
                </th>
                <SortHeader
                  field='status'
                  label='Status'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <th className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-neutral-100'>
              {filteredAndSortedAppointments.map((appointment) => (
                <ModernAppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  viewMode='list'
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AppointmentManagement;
