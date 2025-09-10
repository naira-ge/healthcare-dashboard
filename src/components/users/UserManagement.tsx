/**
 * Modern User Management Component
 * Follows sophisticated healthcare UI design patterns
 * Implements user management with enhanced visual appeal
 */

'use client';

import React, { useState, useMemo } from 'react';
import {
  Users,
  Plus,
  Download,
  Search,
  Shield,
  Eye,
  Edit,
  MoreHorizontal,
  UserPlus,
  Mail,
  Phone,
  Calendar,
  Activity,
  Grid,
  List,
  SortAsc,
  SortDesc,
  Crown,
  Stethoscope,
  Heart,
  Clipboard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { Badge } from '@/design-system/components/data-display/Badge';
import { formatDate } from '@/lib/utils';
import { User, UserRole } from '@/types/auth';
import Link from 'next/link';

// Extended user interface for management
interface ExtendedUser extends User {
  phone: string;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'suspended';
  avatar?: string;
}

// Mock users data
const mockUsers: ExtendedUser[] = [
  {
    id: 'usr-001',
    email: 'admin@healthsystem.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    permissions: [
      'patient:read',
      'patient:write',
      'patient:delete',
      'user:read',
      'user:write',
      'user:delete',
      'reports:read',
      'settings:write'
    ],
    lastLogin: '2024-12-10T08:30:00Z',
    isActive: true,
    phone: '+1 (555) 000-0001',
    department: 'Administration',
    joinDate: '2023-01-15T00:00:00Z',
    status: 'active'
  },
  {
    id: 'usr-002',
    email: 'dr.chen@healthsystem.com',
    firstName: 'Michael',
    lastName: 'Chen',
    role: 'doctor',
    permissions: ['patient:read', 'patient:write', 'reports:read'],
    lastLogin: '2024-12-10T07:45:00Z',
    isActive: true,
    phone: '+1 (555) 000-0002',
    department: 'Cardiology',
    joinDate: '2023-03-10T00:00:00Z',
    status: 'active'
  },
  {
    id: 'usr-003',
    email: 'nurse.park@healthsystem.com',
    firstName: 'Lisa',
    lastName: 'Park',
    role: 'nurse',
    permissions: ['patient:read', 'patient:write'],
    lastLogin: '2024-12-09T16:30:00Z',
    isActive: true,
    phone: '+1 (555) 000-0003',
    department: 'Emergency',
    joinDate: '2023-05-20T00:00:00Z',
    status: 'active'
  },
  {
    id: 'usr-004',
    email: 'sarah.wilson@healthsystem.com',
    firstName: 'Sarah',
    lastName: 'Wilson',
    role: 'receptionist',
    permissions: ['patient:read'],
    lastLogin: '2024-12-10T09:00:00Z',
    isActive: true,
    phone: '+1 (555) 000-0004',
    department: 'Front Desk',
    joinDate: '2023-08-12T00:00:00Z',
    status: 'active'
  },
  {
    id: 'usr-005',
    email: 'dr.rodriguez@healthsystem.com',
    firstName: 'Anna',
    lastName: 'Rodriguez',
    role: 'doctor',
    permissions: ['patient:read', 'patient:write', 'reports:read'],
    lastLogin: '2024-12-08T18:20:00Z',
    isActive: true,
    phone: '+1 (555) 000-0005',
    department: 'Orthopedics',
    joinDate: '2023-02-28T00:00:00Z',
    status: 'inactive'
  }
];

// Types for sorting and filtering
type SortField =
  | 'firstName'
  | 'lastName'
  | 'role'
  | 'department'
  | 'joinDate'
  | 'lastLogin';
type SortDirection = 'asc' | 'desc';
type ViewMode = 'list' | 'grid';
type RoleFilter = 'all' | UserRole;
type StatusFilter = 'all' | 'active' | 'inactive' | 'suspended';

// Options for EnhancedSelect
const roleOptions = [
  { value: 'all', label: 'All Roles', color: 'default' as const },
  { value: 'admin', label: 'Administrator', color: 'purple' as const },
  { value: 'doctor', label: 'Doctor', color: 'blue' as const },
  { value: 'nurse', label: 'Nurse', color: 'green' as const },
  { value: 'receptionist', label: 'Receptionist', color: 'orange' as const }
];

const statusOptions = [
  { value: 'all', label: 'All Status', color: 'default' as const },
  { value: 'active', label: 'Active', color: 'green' as const },
  { value: 'inactive', label: 'Inactive', color: 'default' as const },
  { value: 'suspended', label: 'Suspended', color: 'red' as const }
];

interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

// Role badge component
function UserRoleBadge({ role }: { role: UserRole }) {
  const roleConfig = {
    admin: {
      icon: Crown,
      label: 'Administrator',
      className: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    doctor: {
      icon: Stethoscope,
      label: 'Doctor',
      className: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    nurse: {
      icon: Heart,
      label: 'Nurse',
      className: 'bg-green-50 text-green-700 border-green-200'
    },
    receptionist: {
      icon: Clipboard,
      label: 'Receptionist',
      className: 'bg-orange-50 text-orange-700 border-orange-200'
    }
  };

  const config = roleConfig[role];
  const Icon = config.icon;

  return (
    <Badge className={cn('font-semibold', config.className)}>
      <Icon className='w-3 h-3 mr-1' />
      {config.label}
    </Badge>
  );
}

// Status badge component
function UserStatusBadge({ status }: { status: ExtendedUser['status'] }) {
  const variants = {
    active: 'bg-green-50 text-green-700 border-green-200',
    inactive: 'bg-neutral-50 text-neutral-700 border-neutral-200',
    suspended: 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <Badge className={cn('font-semibold', variants[status])}>{status}</Badge>
  );
}

// Modern user card component
function ModernUserCard({
  user,
  viewMode
}: {
  user: ExtendedUser;
  viewMode: ViewMode;
}) {
  const roleConfig = {
    admin: {
      bgColor: 'from-purple-100 to-indigo-100',
      iconColor: 'text-purple-600'
    },
    doctor: {
      bgColor: 'from-blue-100 to-cyan-100',
      iconColor: 'text-blue-600'
    },
    nurse: {
      bgColor: 'from-green-100 to-emerald-100',
      iconColor: 'text-green-600'
    },
    receptionist: {
      bgColor: 'from-orange-100 to-yellow-100',
      iconColor: 'text-orange-600'
    }
  };

  const config = roleConfig[user.role];

  if (viewMode === 'grid') {
    return (
      <div className='group bg-white rounded-2xl border border-neutral-200/60 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden relative'>
        {/* Status indicator bar */}
        <div
          className={cn(
            'absolute top-0 left-0 right-0 h-1',
            user.status === 'active'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
              : user.status === 'inactive'
              ? 'bg-gradient-to-r from-neutral-300 to-neutral-400'
              : 'bg-gradient-to-r from-red-500 to-pink-500'
          )}
        />

        <div className='p-6'>
          {/* Header */}
          <div className='flex items-start justify-between mb-4'>
            <div className='flex items-center space-x-3'>
              <div className='relative'>
                <div
                  className={cn(
                    'w-12 h-12 bg-gradient-to-br rounded-2xl flex items-center justify-center shadow-inner',
                    config.bgColor
                  )}
                >
                  <span className={cn('text-lg font-bold', config.iconColor)}>
                    {user.firstName[0]}
                    {user.lastName[0]}
                  </span>
                </div>
                {user.status === 'active' && (
                  <div className='absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm' />
                )}
              </div>
              <div>
                <h3 className='font-bold text-neutral-900 text-lg leading-tight'>
                  {user.firstName} {user.lastName}
                </h3>
                <p className='text-sm text-neutral-500 font-medium'>
                  {user.department}
                </p>
              </div>
            </div>
            <UserStatusBadge status={user.status} />
          </div>

          {/* Role & Department */}
          <div className='mb-4'>
            <UserRoleBadge role={user.role} />
          </div>

          {/* Contact Info */}
          <div className='space-y-2 mb-4'>
            <div className='flex items-center text-sm text-neutral-600'>
              <Mail className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
              <span className='truncate font-medium'>{user.email}</span>
            </div>
            <div className='flex items-center text-sm text-neutral-600'>
              <Phone className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
              <span className='font-medium'>{user.phone}</span>
            </div>
            <div className='flex items-center text-sm text-neutral-600'>
              <Calendar className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
              <span className='font-medium'>
                Joined {formatDate(user.joinDate)}
              </span>
            </div>
            {user.lastLogin && (
              <div className='flex items-center text-sm text-neutral-600'>
                <Activity className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
                <span className='font-medium'>
                  Last login {formatDate(user.lastLogin)}
                </span>
              </div>
            )}
          </div>

          {/* Permissions count */}
          <div className='mb-4'>
            <div className='bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-3 border border-indigo-100/50'>
              <div className='flex items-center space-x-2'>
                <Shield className='w-4 h-4 text-indigo-600' />
                <span className='text-xs font-medium text-indigo-700'>
                  Permissions
                </span>
              </div>
              <p className='text-sm font-bold text-indigo-900 mt-1'>
                {user.permissions.length} permissions
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className='flex space-x-2 pt-4 border-t border-neutral-100'>
            <Button
              variant='outline'
              size='sm'
              className='flex-1 font-medium hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all duration-200'
            >
              <Eye className='w-4 h-4 mr-1' />
              View
            </Button>
            <Button
              variant='outline'
              size='sm'
              className='flex-1 font-medium hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition-all duration-200'
            >
              <Edit className='w-4 h-4 mr-1' />
              Edit
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='px-3 hover:bg-neutral-50'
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
      {/* Status indicator */}
      <td className='px-6 py-4 w-4'>
        <div
          className={cn(
            'w-3 h-3 rounded-full shadow-sm',
            user.status === 'active'
              ? 'bg-green-500'
              : user.status === 'inactive'
              ? 'bg-neutral-400'
              : 'bg-red-500'
          )}
        />
      </td>

      {/* User Info */}
      <td className='px-6 py-4'>
        <div className='flex items-center space-x-3'>
          <div className='relative'>
            <div
              className={cn(
                'w-11 h-11 bg-gradient-to-br rounded-xl flex items-center justify-center shadow-inner',
                config.bgColor
              )}
            >
              <span className={cn('text-sm font-bold', config.iconColor)}>
                {user.firstName[0]}
                {user.lastName[0]}
              </span>
            </div>
            {user.status === 'active' && (
              <div className='absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white shadow-sm' />
            )}
          </div>
          <div>
            <div className='font-bold text-neutral-900'>
              {user.firstName} {user.lastName}
            </div>
            <div className='text-sm text-neutral-500 font-medium'>
              {user.email}
            </div>
          </div>
        </div>
      </td>

      {/* Role */}
      <td className='px-6 py-4'>
        <UserRoleBadge role={user.role} />
      </td>

      {/* Department */}
      <td className='px-6 py-4 text-sm font-semibold text-neutral-700'>
        {user.department}
      </td>

      {/* Join Date */}
      <td className='px-6 py-4 text-sm font-medium text-neutral-600'>
        {formatDate(user.joinDate)}
      </td>

      {/* Last Login */}
      <td className='px-6 py-4 text-sm font-medium text-neutral-600'>
        {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
      </td>

      {/* Status */}
      <td className='px-6 py-4'>
        <UserStatusBadge status={user.status} />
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
export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'lastName',
    direction: 'asc'
  });

  const users = mockUsers;

  // Filter and sort users
  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (user) =>
          `${user.firstName} ${user.lastName}`.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.department.toLowerCase().includes(query)
      );
    }

    // Apply role filter
    if (roleFilter !== 'all') {
      result = result.filter((user) => user.role === roleFilter);
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter((user) => user.status === statusFilter);
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortConfig.field) {
        case 'firstName':
          aValue = a.firstName.toLowerCase();
          bValue = b.firstName.toLowerCase();
          break;
        case 'lastName':
          aValue = a.lastName.toLowerCase();
          bValue = b.lastName.toLowerCase();
          break;
        case 'role':
          aValue = a.role;
          bValue = b.role;
          break;
        case 'department':
          aValue = a.department.toLowerCase();
          bValue = b.department.toLowerCase();
          break;
        case 'joinDate':
          aValue = new Date(a.joinDate);
          bValue = new Date(b.joinDate);
          break;
        case 'lastLogin':
          aValue = a.lastLogin ? new Date(a.lastLogin) : new Date(0);
          bValue = b.lastLogin ? new Date(b.lastLogin) : new Date(0);
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, searchQuery, roleFilter, statusFilter, sortConfig]);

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
      <div className='bg-gradient-to-r from-white via-purple-50/30 to-white rounded-2xl border border-purple-100/50 p-6 shadow-sm'>
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
          <div>
            <h1 className='text-3xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-transparent'>
              User Management
            </h1>
            <p className='text-neutral-600 font-medium mt-1'>
              Comprehensive user account and permission management system
            </p>
            <div className='flex items-center space-x-4 mt-3'>
              <div className='flex items-center space-x-2'>
                <div className='w-2 h-2 bg-purple-500 rounded-full animate-pulse'></div>
                <span className='text-sm font-medium text-neutral-600'>
                  {users.length} Total Users
                </span>
              </div>
              <div className='flex items-center space-x-2'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <span className='text-sm font-medium text-neutral-600'>
                  {filteredAndSortedUsers.length} Showing
                </span>
              </div>
            </div>
          </div>

          <div className='flex items-center space-x-3'>
            <Button className='flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-500/25 font-semibold'>
              <UserPlus className='w-4 h-4' />
              <span>Add User</span>
            </Button>

            <Button
              variant='outline'
              className='flex items-center space-x-2 border-purple-200 text-purple-700 hover:bg-purple-50 font-semibold'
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
                placeholder='Search users by name, email, or department...'
                value={searchQuery}
                onChange={setSearchQuery}
                className='w-full pl-11 bg-gradient-to-r from-neutral-50 to-white border-neutral-200 focus:border-purple-400 focus:ring-purple-400/20 font-medium rounded-xl h-12 shadow-inner'
              />
            </div>
          </div>

          {/* Role Filter */}
          <EnhancedSelect
            value={
              roleOptions.find((option) => option.value === roleFilter) || null
            }
            onChange={(selectedOption) => {
              if (selectedOption && !Array.isArray(selectedOption)) {
                setRoleFilter(selectedOption.value as RoleFilter);
              }
            }}
            options={roleOptions}
            placeholder='All Roles'
            variant='default'
            size='md'
            isSearchable={false}
            isClearable={false}
            className='min-w-[140px]'
          />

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
            className='min-w-[120px]'
          />

          {/* Enhanced View Mode Toggle */}
          <div className='flex bg-gradient-to-r from-neutral-100 to-neutral-50 rounded-xl p-1.5 shadow-inner border border-neutral-200'>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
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
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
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

      {/* Users List/Grid */}
      {filteredAndSortedUsers.length === 0 ? (
        <div className='bg-white rounded-lg border border-neutral-200 p-12 text-center'>
          <Users className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
          <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
            {searchQuery || roleFilter !== 'all' || statusFilter !== 'all'
              ? 'No users found'
              : 'No users yet'}
          </h3>
          <p className='text-neutral-600 mb-4'>
            {searchQuery || roleFilter !== 'all' || statusFilter !== 'all'
              ? 'Try adjusting your search criteria or filters.'
              : 'Get started by adding your first user to the system.'}
          </p>
          {searchQuery || roleFilter !== 'all' || statusFilter !== 'all' ? (
            <Button
              onClick={() => {
                setSearchQuery('');
                setRoleFilter('all');
                setStatusFilter('all');
              }}
              variant='outline'
            >
              Clear filters
            </Button>
          ) : (
            <Button>
              <UserPlus className='w-4 h-4 mr-2' />
              Add First User
            </Button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {filteredAndSortedUsers.map((user) => (
            <ModernUserCard key={user.id} user={user} viewMode='grid' />
          ))}
        </div>
      ) : (
        <div className='bg-white rounded-2xl border border-neutral-200/60 shadow-sm overflow-hidden'>
          <table className='min-w-full divide-y divide-neutral-200'>
            <thead className='bg-gradient-to-r from-neutral-50 to-neutral-100/50'>
              <tr>
                <th className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider w-4'>
                  Status
                </th>
                <SortHeader
                  field='firstName'
                  label='User'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='role'
                  label='Role'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='department'
                  label='Department'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='joinDate'
                  label='Join Date'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <SortHeader
                  field='lastLogin'
                  label='Last Login'
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
                <th className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider'>
                  Status
                </th>
                <th className='px-6 py-4 text-left text-xs font-bold text-neutral-600 uppercase tracking-wider'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-neutral-100'>
              {filteredAndSortedUsers.map((user) => (
                <ModernUserCard key={user.id} user={user} viewMode='list' />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
