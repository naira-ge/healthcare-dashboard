/**
 * Patient Detail View Component
 * Comprehensive display of patient information in organized sections
 */

'use client';

import React from 'react';
import { Patient } from '@/types/patient';
import { Badge } from '@/design-system/components/data-display/Badge';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Heart,
  Pill,
  Shield,
  Calendar,
  AlertTriangle,
  FileText,
  Download
} from 'lucide-react';

interface PatientDetailViewProps {
  readonly patient: Patient;
}

export function PatientDetailView({ patient }: PatientDetailViewProps) {
  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className='space-y-6'>
      {/* Patient Summary Card */}
      <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
        <div className='flex items-start justify-between'>
          <div className='flex items-center space-x-4'>
            <div className='w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center'>
              <User className='w-8 h-8 text-primary-600' />
            </div>

            <div>
              <h2 className='text-xl font-semibold text-neutral-900'>
                {patient.firstName} {patient.lastName}
              </h2>
              <div className='flex items-center space-x-4 text-sm text-neutral-600 mt-1'>
                <span>Age: {calculateAge(patient.dateOfBirth)}</span>
                <span>•</span>
                <span>Born: {formatDate(patient.dateOfBirth)}</span>
                <span>•</span>
                <span>Blood Type: {patient.medicalInfo.bloodType}</span>
              </div>
              <div className='flex items-center space-x-2 mt-2'>
                <PatientStatusBadge status={patient.medicalInfo.status} />
                {patient.medicalInfo.lastVisit && (
                  <Badge variant='secondary' size='sm'>
                    Last Visit: {formatDate(patient.medicalInfo.lastVisit)}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Contact Information */}
        <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
          <div className='flex items-center mb-4'>
            <Phone className='w-5 h-5 text-primary-600 mr-2' />
            <h3 className='text-lg font-medium text-neutral-900'>
              Contact Information
            </h3>
          </div>

          <div className='space-y-4'>
            <div className='flex items-center space-x-3'>
              <Mail className='w-4 h-4 text-neutral-400' />
              <div>
                <p className='text-sm font-medium text-neutral-900'>Email</p>
                <p className='text-sm text-neutral-600'>{patient.email}</p>
              </div>
            </div>

            <div className='flex items-center space-x-3'>
              <Phone className='w-4 h-4 text-neutral-400' />
              <div>
                <p className='text-sm font-medium text-neutral-900'>Phone</p>
                <p className='text-sm text-neutral-600'>{patient.phone}</p>
              </div>
            </div>

            <div className='flex items-start space-x-3'>
              <MapPin className='w-4 h-4 text-neutral-400 mt-1' />
              <div>
                <p className='text-sm font-medium text-neutral-900'>Address</p>
                <div className='text-sm text-neutral-600'>
                  <p>{patient.address.street}</p>
                  <p>
                    {patient.address.city}, {patient.address.state}{' '}
                    {patient.address.zipCode}
                  </p>
                  <p>{patient.address.country}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
          <div className='flex items-center mb-4'>
            <AlertTriangle className='w-5 h-5 text-amber-600 mr-2' />
            <h3 className='text-lg font-medium text-neutral-900'>
              Emergency Contact
            </h3>
          </div>

          <div className='space-y-3'>
            <div>
              <p className='text-sm font-medium text-neutral-900'>Name</p>
              <p className='text-sm text-neutral-600'>
                {patient.emergencyContact.name}
              </p>
            </div>

            <div>
              <p className='text-sm font-medium text-neutral-900'>
                Relationship
              </p>
              <p className='text-sm text-neutral-600'>
                {patient.emergencyContact.relationship}
              </p>
            </div>

            <div>
              <p className='text-sm font-medium text-neutral-900'>Phone</p>
              <p className='text-sm text-neutral-600'>
                {patient.emergencyContact.phone}
              </p>
            </div>

            {patient.emergencyContact.email && (
              <div>
                <p className='text-sm font-medium text-neutral-900'>Email</p>
                <p className='text-sm text-neutral-600'>
                  {patient.emergencyContact.email}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Medical Information */}
      <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
        <div className='flex items-center mb-6'>
          <Heart className='w-5 h-5 text-red-600 mr-2' />
          <h3 className='text-lg font-medium text-neutral-900'>
            Medical Information
          </h3>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {/* Allergies */}
          <div>
            <h4 className='text-sm font-medium text-neutral-900 mb-3'>
              Allergies
            </h4>
            {patient.medicalInfo.allergies.length > 0 ? (
              <div className='space-y-2'>
                {patient.medicalInfo.allergies.map((allergy) => (
                  <Badge key={allergy} variant='warning' size='sm'>
                    {allergy}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className='text-sm text-neutral-500'>No known allergies</p>
            )}
          </div>

          {/* Medical Conditions */}
          <div>
            <h4 className='text-sm font-medium text-neutral-900 mb-3'>
              Medical Conditions
            </h4>
            {patient.medicalInfo.conditions.length > 0 ? (
              <div className='space-y-2'>
                {patient.medicalInfo.conditions.map((condition) => (
                  <Badge key={condition} variant='secondary' size='sm'>
                    {condition}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className='text-sm text-neutral-500'>No known conditions</p>
            )}
          </div>

          {/* Vital Info */}
          <div>
            <h4 className='text-sm font-medium text-neutral-900 mb-3'>
              Vital Information
            </h4>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <span className='text-neutral-600'>Blood Type:</span>
                <span className='font-medium'>
                  {patient.medicalInfo.bloodType}
                </span>
              </div>
              <div className='flex justify-between'>
                <span className='text-neutral-600'>Status:</span>
                <PatientStatusBadge
                  status={patient.medicalInfo.status}
                  size='sm'
                />
              </div>
              {patient.medicalInfo.lastVisit && (
                <div className='flex justify-between'>
                  <span className='text-neutral-600'>Last Visit:</span>
                  <span className='font-medium'>
                    {formatDate(patient.medicalInfo.lastVisit)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Current Medications */}
      <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
        <div className='flex items-center mb-6'>
          <Pill className='w-5 h-5 text-blue-600 mr-2' />
          <h3 className='text-lg font-medium text-neutral-900'>
            Current Medications
          </h3>
        </div>

        {patient.medicalInfo.currentMedications.length > 0 ? (
          <div className='space-y-4'>
            {patient.medicalInfo.currentMedications
              .filter((med) => med.isActive)
              .map((medication) => (
                <div
                  key={medication.id}
                  className='border border-neutral-200 rounded-lg p-4'
                >
                  <div className='flex items-start justify-between'>
                    <div className='flex-1'>
                      <h4 className='font-medium text-neutral-900'>
                        {medication.name}
                      </h4>
                      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-2 text-sm text-neutral-600'>
                        <div>
                          <span className='font-medium'>Dosage:</span>{' '}
                          {medication.dosage}
                        </div>
                        <div>
                          <span className='font-medium'>Frequency:</span>{' '}
                          {medication.frequency}
                        </div>
                        <div>
                          <span className='font-medium'>Prescribed by:</span>{' '}
                          {medication.prescribedBy}
                        </div>
                        <div>
                          <span className='font-medium'>Started:</span>{' '}
                          {formatDate(medication.startDate)}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={medication.isActive ? 'success' : 'secondary'}
                      size='sm'
                    >
                      {medication.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className='text-neutral-500'>No current medications</p>
        )}
      </div>

      {/* Insurance Information */}
      <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
        <div className='flex items-center mb-6'>
          <Shield className='w-5 h-5 text-green-600 mr-2' />
          <h3 className='text-lg font-medium text-neutral-900'>
            Insurance Information
          </h3>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='space-y-4'>
            <div>
              <p className='text-sm font-medium text-neutral-900'>
                Insurance Provider
              </p>
              <p className='text-sm text-neutral-600'>
                {patient.insurance.provider}
              </p>
            </div>

            <div>
              <p className='text-sm font-medium text-neutral-900'>
                Policy Number
              </p>
              <p className='text-sm text-neutral-600 font-mono'>
                {patient.insurance.policyNumber}
              </p>
            </div>

            {patient.insurance.groupNumber && (
              <div>
                <p className='text-sm font-medium text-neutral-900'>
                  Group Number
                </p>
                <p className='text-sm text-neutral-600 font-mono'>
                  {patient.insurance.groupNumber}
                </p>
              </div>
            )}
          </div>

          <div className='space-y-4'>
            <div>
              <p className='text-sm font-medium text-neutral-900'>
                Effective Date
              </p>
              <p className='text-sm text-neutral-600'>
                {formatDate(patient.insurance.effectiveDate)}
              </p>
            </div>

            {patient.insurance.expirationDate && (
              <div>
                <p className='text-sm font-medium text-neutral-900'>
                  Expiration Date
                </p>
                <p className='text-sm text-neutral-600'>
                  {formatDate(patient.insurance.expirationDate)}
                </p>
              </div>
            )}

            <div className='grid grid-cols-2 gap-4'>
              <div>
                <p className='text-sm font-medium text-neutral-900'>Copay</p>
                <p className='text-sm text-neutral-600'>
                  {formatCurrency(patient.insurance.copay)}
                </p>
              </div>

              <div>
                <p className='text-sm font-medium text-neutral-900'>
                  Deductible
                </p>
                <p className='text-sm text-neutral-600'>
                  {formatCurrency(patient.insurance.deductible)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
        <div className='flex items-center mb-6'>
          <FileText className='w-5 h-5 text-purple-600 mr-2' />
          <h3 className='text-lg font-medium text-neutral-900'>Documents</h3>
        </div>

        {patient.documents.length > 0 ? (
          <div className='space-y-3'>
            {patient.documents.map((document) => (
              <div
                key={document.id}
                className='flex items-center justify-between p-3 border border-neutral-200 rounded-lg'
              >
                <div className='flex items-center space-x-3'>
                  <FileText className='w-4 h-4 text-neutral-400' />
                  <div>
                    <p className='text-sm font-medium text-neutral-900'>
                      {document.name}
                    </p>
                    <div className='flex items-center space-x-2 text-xs text-neutral-500'>
                      <Badge variant='secondary' size='sm'>
                        {document.type
                          .replace('_', ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                      </Badge>
                      <span>•</span>
                      <span>Uploaded {formatDate(document.uploadDate)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => window.open(document.url, '_blank')}
                  className='p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors'
                >
                  <Download className='w-4 h-4' />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className='text-neutral-500'>No documents uploaded</p>
        )}
      </div>

      {/* Patient Timeline */}
      <div className='bg-white rounded-lg shadow-sm border border-neutral-200 p-6'>
        <div className='flex items-center mb-6'>
          <Calendar className='w-5 h-5 text-indigo-600 mr-2' />
          <h3 className='text-lg font-medium text-neutral-900'>
            Patient Timeline
          </h3>
        </div>

        <div className='space-y-4'>
          <div className='flex items-start space-x-3'>
            <div className='w-2 h-2 bg-green-500 rounded-full mt-2'></div>
            <div>
              <p className='text-sm font-medium text-neutral-900'>
                Patient Record Created
              </p>
              <p className='text-xs text-neutral-500'>
                {formatDate(patient.createdAt)}
              </p>
            </div>
          </div>

          {patient.medicalInfo.lastVisit && (
            <div className='flex items-start space-x-3'>
              <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
              <div>
                <p className='text-sm font-medium text-neutral-900'>
                  Last Visit
                </p>
                <p className='text-xs text-neutral-500'>
                  {formatDate(patient.medicalInfo.lastVisit)}
                </p>
              </div>
            </div>
          )}

          <div className='flex items-start space-x-3'>
            <div className='w-2 h-2 bg-neutral-300 rounded-full mt-2'></div>
            <div>
              <p className='text-sm font-medium text-neutral-900'>
                Last Updated
              </p>
              <p className='text-xs text-neutral-500'>
                {formatDate(patient.updatedAt)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
