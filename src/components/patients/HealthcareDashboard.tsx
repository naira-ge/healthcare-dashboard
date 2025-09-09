/**
 * Professional Healthcare Dashboard
 * Implements best UI/UX practices for medical dashboards
 * Senior frontend architect approach with healthcare-specific design patterns
 */

'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  Search,
  Filter,
  Plus,
  Download,
  Grid3x3,
  List,
  Calendar,
  Clock,
  TrendingUp,
  AlertTriangle,
  Users,
  Activity,
  Heart,
  Phone,
  Mail,
  Eye,
  Edit,
  MoreHorizontal,
  ChevronDown,
  MapPin,
  FileText,
  Shield,
  Zap,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { Input } from '@/design-system/components/forms/Input';
import { Badge } from '@/design-system/components/data-display/Badge';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { UrgencyIndicator } from '@/design-system/components/healthcare/UrgencyIndicator';
import { SearchInput } from '@/design-system/components/complex/SearchInput';
import { usePatients } from '@/hooks/usePatients';
import { calculateAge, formatDate, formatPhoneNumber } from '@/lib/utils';
import { Patient } from '@/types/patient';
import { MedicalAnalytics } from '@/components/dashboard/MedicalAnalytics';
import Link from 'next/link';

// Healthcare Dashboard Stats Card
interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'red' | 'purple' | 'orange';
}

function StatsCard({
  title,
  value,
  change,
  trend,
  icon,
  color
}: StatsCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200'
  };

  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-neutral-500'
  };

  return (
    <div className='bg-white rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow'>
      <div className='flex items-start justify-between'>
        <div>
          <p className='text-sm font-medium text-neutral-600 mb-1'>{title}</p>
          <p className='text-3xl font-bold text-neutral-900'>{value}</p>
          {change && trend && (
            <p className={cn('text-sm font-medium mt-2', trendColors[trend])}>
              {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'} {change}
            </p>
          )}
        </div>
        <div className={cn('p-3 rounded-lg border', colorClasses[color])}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Quick Actions Component
function QuickActions() {
  const actions = [
    {
      label: 'Add Patient',
      icon: Plus,
      href: '/patients/new',
      color: 'bg-primary-600 hover:bg-primary-700'
    },
    {
      label: 'Schedule Appointment',
      icon: Calendar,
      href: '/appointments/new',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      label: 'Emergency Check',
      icon: AlertTriangle,
      href: '/emergency',
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      label: 'Reports',
      icon: FileText,
      href: '/reports',
      color: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
      {actions.map((action) => (
        <Link key={action.label} href={action.href}>
          <Button
            className={cn('w-full h-16 flex-col space-y-1', action.color)}
          >
            <action.icon className='w-5 h-5' />
            <span className='text-sm font-medium'>{action.label}</span>
          </Button>
        </Link>
      ))}
    </div>
  );
}

// Enhanced Patient Card for Grid View
interface PatientCardProps {
  patient: Patient;
  onSelect: (patient: Patient) => void;
  isSelected: boolean;
}

function PatientCard({ patient, onSelect, isSelected }: PatientCardProps) {
  const age = calculateAge(patient.dateOfBirth);
  const lastVisit = patient.medicalInfo?.lastVisit;
  const urgencyLevel =
    patient.medicalInfo?.status === 'critical'
      ? 'critical'
      : patient.medicalInfo?.status === 'active'
      ? 'urgent'
      : 'normal';

  return (
    <div
      className={cn(
        'bg-white rounded-xl border-2 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer relative overflow-hidden',
        isSelected
          ? 'border-primary-500 ring-4 ring-primary-100'
          : 'border-neutral-200 hover:border-neutral-300'
      )}
      onClick={() => onSelect(patient)}
    >
      {/* Urgency Strip */}
      {urgencyLevel === 'critical' && (
        <div className='absolute top-0 left-0 right-0 h-1 bg-red-500' />
      )}
      {urgencyLevel === 'urgent' && (
        <div className='absolute top-0 left-0 right-0 h-1 bg-orange-500' />
      )}

      <div className='p-6'>
        {/* Header */}
        <div className='flex items-start justify-between mb-4'>
          <div className='flex items-center space-x-3'>
            <div className='w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center'>
              <span className='text-primary-700 font-semibold text-lg'>
                {patient.firstName[0]}
                {patient.lastName[0]}
              </span>
            </div>
            <div>
              <h3 className='font-semibold text-lg text-neutral-900 leading-tight'>
                {patient.firstName} {patient.lastName}
              </h3>
              <p className='text-sm text-neutral-500'>
                {age > 0 ? `${age} years old` : 'Age unknown'} • ID:{' '}
                {patient.id.slice(-6)}
              </p>
            </div>
          </div>
          <PatientStatusBadge
            status={patient.medicalInfo?.status || 'inactive'}
            size='sm'
          />
        </div>

        {/* Quick Info */}
        <div className='space-y-3 mb-4'>
          <div className='flex items-center text-sm text-neutral-600'>
            <Mail className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
            <span className='truncate'>{patient.email}</span>
          </div>
          <div className='flex items-center text-sm text-neutral-600'>
            <Phone className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
            <span>{formatPhoneNumber(patient.phone)}</span>
          </div>
          <div className='flex items-center text-sm text-neutral-600'>
            <Clock className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
            <span>
              {lastVisit
                ? `Last visit: ${formatDate(lastVisit)}`
                : 'No recent visits'}
            </span>
          </div>
        </div>

        {/* Medical Highlights */}
        {patient.medicalInfo?.bloodType && (
          <div className='mb-4'>
            <div className='flex items-center text-xs text-neutral-500 mb-2'>
              <Activity className='w-3 h-3 mr-1' />
              <span>Blood Type</span>
            </div>
            <Badge variant='outline' className='text-xs'>
              {patient.medicalInfo.bloodType}
            </Badge>
          </div>
        )}

        {/* Conditions Preview */}
        {patient.medicalInfo?.conditions &&
          patient.medicalInfo.conditions.length > 0 && (
            <div className='mb-4'>
              <div className='flex items-center text-xs text-neutral-500 mb-2'>
                <Heart className='w-3 h-3 mr-1' />
                <span>Active Conditions</span>
              </div>
              <div className='flex flex-wrap gap-1'>
                {patient.medicalInfo.conditions
                  .slice(0, 2)
                  .map((condition, index) => (
                    <Badge key={index} variant='secondary' className='text-xs'>
                      {condition}
                    </Badge>
                  ))}
                {patient.medicalInfo.conditions.length > 2 && (
                  <Badge variant='outline' className='text-xs'>
                    +{patient.medicalInfo.conditions.length - 2} more
                  </Badge>
                )}
              </div>
            </div>
          )}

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
    </div>
  );
}

// Enhanced Patient Row for List View
function PatientRow({ patient, onSelect, isSelected }: PatientCardProps) {
  const age = calculateAge(patient.dateOfBirth);
  const lastVisit = patient.medicalInfo?.lastVisit;
  const urgencyLevel =
    patient.medicalInfo?.status === 'critical'
      ? 'critical'
      : patient.medicalInfo?.status === 'active'
      ? 'urgent'
      : 'normal';

  return (
    <tr
      className={cn(
        'border-b border-neutral-100 hover:bg-neutral-25 cursor-pointer transition-colors',
        isSelected && 'bg-primary-25 border-primary-200'
      )}
      onClick={() => onSelect(patient)}
    >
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
            <div className='text-sm text-neutral-500'>
              ID: {patient.id.slice(-6)}
            </div>
          </div>
        </div>
      </td>

      {/* Age */}
      <td className='px-6 py-4 text-sm text-neutral-900'>
        {age > 0 ? `${age} years` : 'Unknown'}
      </td>

      {/* Contact */}
      <td className='px-6 py-4 text-sm text-neutral-600'>
        <div>{formatPhoneNumber(patient.phone)}</div>
        <div className='text-xs text-neutral-400 truncate max-w-[200px]'>
          {patient.email}
        </div>
      </td>

      {/* Last Visit */}
      <td className='px-6 py-4 text-sm text-neutral-600'>
        {lastVisit ? formatDate(lastVisit) : 'No visits'}
      </td>

      {/* Status */}
      <td className='px-6 py-4'>
        <PatientStatusBadge
          status={patient.medicalInfo?.status || 'inactive'}
          size='sm'
        />
      </td>

      {/* Blood Type */}
      <td className='px-6 py-4 text-sm text-neutral-600'>
        {patient.medicalInfo?.bloodType || 'Unknown'}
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

// Main Healthcare Dashboard Component
export function HealthcareDashboard() {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'patients' | 'analytics'
  >('overview');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatients, setSelectedPatients] = useState<string[]>([]);

  const { data: patientsResponse, isLoading, error } = usePatients();
  const patients = patientsResponse?.data || [];

  // Dashboard Statistics
  const stats = useMemo(() => {
    const totalPatients = patients.length;
    const criticalPatients = patients.filter(
      (p) => p.medicalInfo?.status === 'critical'
    ).length;
    const activePatients = patients.filter(
      (p) => p.medicalInfo?.status === 'active'
    ).length;
    const recentVisits = patients.filter((p) => {
      if (!p.medicalInfo?.lastVisit) return false;
      const lastVisit = new Date(p.medicalInfo.lastVisit);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return lastVisit > weekAgo;
    }).length;

    return {
      total: totalPatients,
      critical: criticalPatients,
      active: activePatients,
      recentVisits
    };
  }, [patients]);

  // Filtered patients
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

  const handlePatientSelect = useCallback((patient: Patient) => {
    setSelectedPatients((prev) =>
      prev.includes(patient.id)
        ? prev.filter((id) => id !== patient.id)
        : [...prev, patient.id]
    );
  }, []);

  if (isLoading) {
    return (
      <div className='space-y-6'>
        <div className='animate-pulse'>
          <div className='h-8 bg-neutral-200 rounded w-1/4 mb-4'></div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
            {[...Array(4)].map((_, i) => (
              <div key={i} className='h-32 bg-neutral-200 rounded-xl'></div>
            ))}
          </div>
          <div className='h-96 bg-neutral-200 rounded-xl'></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
        <AlertTriangle className='w-12 h-12 text-red-500 mx-auto mb-4' />
        <h3 className='text-lg font-semibold text-red-900 mb-2'>
          Error Loading Dashboard
        </h3>
        <p className='text-red-700'>
          Unable to load patient data. Please try refreshing the page.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-8'>
      {/* Header */}
      <div>
        <h1 className='text-3xl font-bold text-neutral-900 mb-2'>
          Healthcare Dashboard
        </h1>
        <p className='text-neutral-600'>
          Comprehensive patient management and healthcare analytics
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className='border-b border-neutral-200'>
        <nav className='flex space-x-8'>
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'patients', label: 'Patient Management', icon: Users },
            { id: 'analytics', label: 'Medical Analytics', icon: TrendingUp }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              )}
            >
              <tab.icon className='w-5 h-5' />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <>
          {/* Quick Actions */}
          <section>
            <h2 className='text-lg font-semibold text-neutral-900 mb-4'>
              Quick Actions
            </h2>
            <QuickActions />
          </section>

          {/* Statistics */}
          <section>
            <h2 className='text-lg font-semibold text-neutral-900 mb-4'>
              Patient Overview
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
              <StatsCard
                title='Total Patients'
                value={stats.total}
                change='+12% from last month'
                trend='up'
                icon={<Users className='w-6 h-6' />}
                color='blue'
              />
              <StatsCard
                title='Critical Patients'
                value={stats.critical}
                change={
                  stats.critical === 0
                    ? 'No critical cases'
                    : `${stats.critical} need attention`
                }
                trend={stats.critical === 0 ? 'neutral' : 'down'}
                icon={<AlertTriangle className='w-6 h-6' />}
                color='red'
              />
              <StatsCard
                title='Active Patients'
                value={stats.active}
                change='+8% from last week'
                trend='up'
                icon={<Activity className='w-6 h-6' />}
                color='green'
              />
              <StatsCard
                title='Recent Visits'
                value={stats.recentVisits}
                change='Last 7 days'
                trend='neutral'
                icon={<Calendar className='w-6 h-6' />}
                color='purple'
              />
            </div>
          </section>

          {/* Recent Patients Preview */}
          <section>
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-lg font-semibold text-neutral-900'>
                Recent Patients
              </h2>
              <Button
                variant='outline'
                onClick={() => setActiveTab('patients')}
                className='text-sm'
              >
                View All Patients
              </Button>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {filteredPatients.slice(0, 6).map((patient) => (
                <PatientCard
                  key={patient.id}
                  patient={patient}
                  onSelect={handlePatientSelect}
                  isSelected={selectedPatients.includes(patient.id)}
                />
              ))}
            </div>
            {filteredPatients.length === 0 && (
              <div className='bg-neutral-50 rounded-xl border border-neutral-200 p-8 text-center'>
                <User className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
                <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
                  No patients yet
                </h3>
                <p className='text-neutral-600 mb-4'>
                  Start by adding your first patient to the system.
                </p>
                <Link href='/patients/new'>
                  <Button>
                    <Plus className='w-4 h-4 mr-2' />
                    Add First Patient
                  </Button>
                </Link>
              </div>
            )}
          </section>
        </>
      )}

      {activeTab === 'analytics' && <MedicalAnalytics />}

      {activeTab === 'patients' && (
        /* Patient Management */
        <section>
          <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6'>
            <div>
              <h2 className='text-lg font-semibold text-neutral-900'>
                Patient Management
              </h2>
              <p className='text-sm text-neutral-600'>
                Showing {filteredPatients.length} of {patients.length} patients
                {selectedPatients.length > 0 &&
                  ` • ${selectedPatients.length} selected`}
              </p>
            </div>

            <div className='flex items-center space-x-3'>
              {/* Search */}
              <div className='w-full lg:w-80'>
                <SearchInput
                  placeholder='Search patients by name, email, phone, or ID...'
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
              </div>

              {/* View Toggle */}
              <div className='flex border border-neutral-200 rounded-lg'>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size='sm'
                  onClick={() => setViewMode('grid')}
                  className='rounded-r-none border-r-0'
                >
                  <Grid3x3 className='w-4 h-4' />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size='sm'
                  onClick={() => setViewMode('list')}
                  className='rounded-l-none'
                >
                  <List className='w-4 h-4' />
                </Button>
              </div>
            </div>
          </div>

          {/* Patient List/Grid */}
          {filteredPatients.length === 0 ? (
            <div className='bg-white rounded-xl border border-neutral-200 p-12 text-center'>
              <Search className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
              <h3 className='text-lg font-semibold text-neutral-900 mb-2'>
                {searchQuery ? 'No patients found' : 'No patients yet'}
              </h3>
              <p className='text-neutral-600 mb-4'>
                {searchQuery
                  ? 'Try adjusting your search criteria or clear the search to see all patients.'
                  : 'Get started by adding your first patient to the system.'}
              </p>
              {searchQuery ? (
                <Button onClick={() => setSearchQuery('')} variant='outline'>
                  Clear search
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
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {filteredPatients.map((patient) => (
                <PatientCard
                  key={patient.id}
                  patient={patient}
                  onSelect={handlePatientSelect}
                  isSelected={selectedPatients.includes(patient.id)}
                />
              ))}
            </div>
          ) : (
            <div className='bg-white rounded-xl border border-neutral-200 overflow-hidden'>
              <table className='min-w-full divide-y divide-neutral-200'>
                <thead className='bg-neutral-50'>
                  <tr>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider w-4'>
                      Priority
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Patient
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Age
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Contact
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Last Visit
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Status
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Blood Type
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider'>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className='bg-white divide-y divide-neutral-200'>
                  {filteredPatients.map((patient) => (
                    <PatientRow
                      key={patient.id}
                      patient={patient}
                      onSelect={handlePatientSelect}
                      isSelected={selectedPatients.includes(patient.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default HealthcareDashboard;
