/**
 * Modern Patient Card Component
 * Inspired by sophisticated healthcare UI design patterns
 * Implements TAKE_HOME_TASK.md requirements with enhanced visual appeal
 */

'use client';

import React from 'react';
import {
  Eye,
  Edit,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  Activity,
  Heart,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/design-system/components/forms/Button';
import { Badge } from '@/design-system/components/data-display/Badge';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import { calculateAge, formatDate, formatPhoneNumber } from '@/lib/utils';
import { Patient } from '@/types/patient';
import Link from 'next/link';

interface ModernPatientCardProps {
  patient: Patient;
  viewMode: 'grid' | 'list';
}

export function ModernPatientCard({
  patient,
  viewMode
}: ModernPatientCardProps) {
  const age = calculateAge(patient.dateOfBirth);
  const lastVisit = patient.medicalInfo?.lastVisit;
  const status = patient.medicalInfo?.status || 'inactive';

  if (viewMode === 'grid') {
    return (
      <div className='group bg-white rounded-2xl border border-neutral-200/60 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden relative'>
        {/* Status indicator bar */}
        <div
          className={cn(
            'absolute top-0 left-0 right-0 h-1',
            status === 'critical'
              ? 'bg-gradient-to-r from-red-500 to-pink-500'
              : status === 'active'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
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
                    {patient.firstName[0]}
                    {patient.lastName[0]}
                  </span>
                </div>
                {status === 'critical' && (
                  <div className='absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-sm' />
                )}
              </div>
              <div>
                <h3 className='font-bold text-neutral-900 text-lg leading-tight'>
                  {patient.firstName} {patient.lastName}
                </h3>
                <p className='text-sm text-neutral-500 font-medium'>
                  {age > 0 ? `${age} years old` : 'Age unknown'}
                </p>
              </div>
            </div>
            <PatientStatusBadge status={status} size='sm' />
          </div>

          {/* Quick Stats */}
          <div className='grid grid-cols-2 gap-3 mb-4'>
            <div className='bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 border border-blue-100/50'>
              <div className='flex items-center space-x-2'>
                <Heart className='w-4 h-4 text-blue-600' />
                <span className='text-xs font-medium text-blue-700'>
                  Blood Type
                </span>
              </div>
              <p className='text-sm font-bold text-blue-900 mt-1'>
                {patient.medicalInfo?.bloodType || 'Unknown'}
              </p>
            </div>
            <div className='bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-3 border border-green-100/50'>
              <div className='flex items-center space-x-2'>
                <Activity className='w-4 h-4 text-green-600' />
                <span className='text-xs font-medium text-green-700'>
                  Status
                </span>
              </div>
              <p className='text-sm font-bold text-green-900 mt-1 capitalize'>
                {status}
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className='space-y-2 mb-4'>
            <div className='flex items-center text-sm text-neutral-600'>
              <Mail className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
              <span className='truncate font-medium'>{patient.email}</span>
            </div>
            <div className='flex items-center text-sm text-neutral-600'>
              <Phone className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
              <span className='font-medium'>
                {formatPhoneNumber(patient.phone)}
              </span>
            </div>
            <div className='flex items-center text-sm text-neutral-600'>
              <Calendar className='w-4 h-4 mr-2 text-neutral-400 flex-shrink-0' />
              <span className='font-medium'>
                {lastVisit
                  ? `Last visit: ${formatDate(lastVisit)}`
                  : 'No visits recorded'}
              </span>
            </div>
          </div>

          {/* Medical Conditions */}
          {patient.medicalInfo?.conditions &&
            patient.medicalInfo.conditions.length > 0 && (
              <div className='mb-4'>
                <div className='flex items-center text-xs font-semibold text-neutral-600 mb-2'>
                  <Activity className='w-3 h-3 mr-1' />
                  <span>Active Conditions</span>
                </div>
                <div className='flex flex-wrap gap-1'>
                  {patient.medicalInfo.conditions
                    .slice(0, 2)
                    .map((condition, index) => (
                      <Badge
                        key={index}
                        variant='secondary'
                        className='text-xs bg-orange-50 text-orange-700 border-orange-200'
                      >
                        {condition}
                      </Badge>
                    ))}
                  {patient.medicalInfo.conditions.length > 2 && (
                    <Badge
                      variant='outline'
                      className='text-xs bg-neutral-50 text-neutral-600'
                    >
                      +{patient.medicalInfo.conditions.length - 2} more
                    </Badge>
                  )}
                </div>
              </div>
            )}

          {/* Actions */}
          <div className='flex space-x-2 pt-4 border-t border-neutral-100'>
            <Link href={`/patients/${patient.id}`} className='flex-1'>
              <Button
                variant='outline'
                size='sm'
                className='w-full font-medium hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all duration-200'
              >
                <Eye className='w-4 h-4 mr-1' />
                View
              </Button>
            </Link>
            <Link href={`/patients/${patient.id}/edit`} className='flex-1'>
              <Button
                variant='outline'
                size='sm'
                className='w-full font-medium hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition-all duration-200'
              >
                <Edit className='w-4 h-4 mr-1' />
                Edit
              </Button>
            </Link>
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
            status === 'critical'
              ? 'bg-red-500'
              : status === 'active'
              ? 'bg-green-500'
              : 'bg-neutral-400'
          )}
        />
      </td>

      {/* Patient Info */}
      <td className='px-6 py-4'>
        <div className='flex items-center space-x-3'>
          <div className='relative'>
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
          <div>
            <div className='font-bold text-neutral-900'>
              {patient.firstName} {patient.lastName}
            </div>
            <div className='text-sm text-neutral-500 font-medium'>
              {patient.email}
            </div>
          </div>
        </div>
      </td>

      {/* Age */}
      <td className='px-6 py-4 text-sm font-semibold text-neutral-700'>
        {age > 0 ? `${age} years` : 'Unknown'}
      </td>

      {/* Last Visit */}
      <td className='px-6 py-4 text-sm font-medium text-neutral-600'>
        {lastVisit ? formatDate(lastVisit) : 'No visits'}
      </td>

      {/* Status */}
      <td className='px-6 py-4'>
        <PatientStatusBadge status={status} size='sm' />
      </td>

      {/* Contact */}
      <td className='px-6 py-4 text-sm font-medium text-neutral-600'>
        {formatPhoneNumber(patient.phone)}
      </td>

      {/* Actions */}
      <td className='px-6 py-4'>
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
          <Button variant='ghost' size='sm' className='p-2 hover:bg-neutral-50'>
            <MoreHorizontal className='w-4 h-4' />
          </Button>
        </div>
      </td>
    </tr>
  );
}

export default ModernPatientCard;
