/**
 * Documents Step
 * File upload and document management for patient files
 */

'use client';

import React, { useState, useCallback } from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { PatientFormData } from '@/lib/validations';
import { Button } from '@/design-system/components/forms/Button';
import { EnhancedSelect } from '@/design-system/components/forms/EnhancedSelect';
import { FormField } from '@/components/ui/FormField';
import { Badge } from '@/design-system/components/data-display/Badge';
import { Upload, File, X, Download, Eye } from 'lucide-react';

interface DocumentsStepProps {
  readonly disabled?: boolean;
}

const DOCUMENT_TYPES = [
  { value: 'medical_record', label: 'Medical Record' },
  { value: 'insurance_card', label: 'Insurance Card' },
  { value: 'photo_id', label: 'Photo ID' },
  { value: 'test_result', label: 'Test Result' },
  { value: 'other', label: 'Other' }
] as const;

// Options for EnhancedSelect
const documentTypeOptions = DOCUMENT_TYPES.map((type) => ({
  value: type.value,
  label: type.label,
  color: 'default' as const
}));

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

export function DocumentsStep({ disabled = false }: DocumentsStepProps) {
  const { control } = useFormContext<PatientFormData>();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const {
    fields: documents,
    append: addDocument,
    remove: removeDocument
  } = useFieldArray({
    control,
    name: 'documents'
  });

  // File upload handler (mock implementation)
  const handleFileUpload = useCallback(
    async (files: FileList | null, documentType: string) => {
      if (!files || files.length === 0) return;

      setIsUploading(true);
      setUploadError(null);

      try {
        for (let i = 0; i < files.length; i++) {
          const file = files[i];

          // Validate file size
          if (file.size > MAX_FILE_SIZE) {
            throw new Error(
              `File "${file.name}" is too large. Maximum size is 10MB.`
            );
          }

          // Validate file type
          if (!ALLOWED_FILE_TYPES.includes(file.type)) {
            throw new Error(`File type "${file.type}" is not supported.`);
          }

          // Mock upload delay
          await new Promise((resolve) => setTimeout(resolve, 1000));

          // In a real implementation, you would upload to a file storage service
          // For now, we'll create a mock URL
          const mockUrl = URL.createObjectURL(file);

          const newDocument = {
            id: `doc-${Date.now()}-${i}`,
            type: documentType as any,
            name: file.name,
            uploadDate: new Date().toISOString(),
            fileSize: file.size,
            mimeType: file.type,
            url: mockUrl
          };

          addDocument(newDocument);
        }
      } catch (error) {
        setUploadError(
          error instanceof Error ? error.message : 'Upload failed'
        );
      } finally {
        setIsUploading(false);
      }
    },
    [addDocument]
  );

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getDocumentTypeLabel = (type: string) => {
    const docType = DOCUMENT_TYPES.find((t) => t.value === type);
    return docType ? docType.label : 'Unknown';
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) {
      return <Eye className='w-4 h-4' />;
    }
    return <File className='w-4 h-4' />;
  };

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-medium text-neutral-900 mb-4'>
          Documents & Files
        </h3>
        <p className='text-sm text-neutral-600 mb-6'>
          Upload patient documents such as insurance cards, medical records, and
          test results.
        </p>
      </div>

      {/* Upload Section */}
      {!disabled && (
        <div className='border-2 border-dashed border-neutral-300 rounded-lg p-6'>
          <div className='text-center'>
            <Upload className='w-12 h-12 text-neutral-400 mx-auto mb-4' />
            <h4 className='text-lg font-medium text-neutral-900 mb-2'>
              Upload Documents
            </h4>
            <p className='text-sm text-neutral-600 mb-4'>
              Select document type and choose files to upload
            </p>

            {/* Document Type Selection */}
            <div className='max-w-xs mx-auto mb-4'>
              <FormField label='Document Type'>
                <EnhancedSelect
                  id='documentType'
                  value={
                    documentTypeOptions.find(
                      (option) => option.value === 'medical_record'
                    ) || null
                  }
                  onChange={(selectedOption) => {
                    if (selectedOption && !Array.isArray(selectedOption)) {
                      // Handle document type change if needed
                    }
                  }}
                  options={documentTypeOptions}
                  placeholder='Select document type'
                  variant='default'
                  size='md'
                  isSearchable={false}
                  isClearable={false}
                  className='w-full'
                />
              </FormField>
            </div>

            {/* File Input */}
            <input
              type='file'
              id='fileInput'
              multiple
              accept='.pdf,.jpg,.jpeg,.png,.webp,.doc,.docx'
              onChange={(e) => {
                const documentType =
                  (document.getElementById('documentType') as HTMLSelectElement)
                    ?.value || 'other';
                handleFileUpload(e.target.files, documentType);
              }}
              className='hidden'
            />

            <Button
              type='button'
              onClick={() => document.getElementById('fileInput')?.click()}
              disabled={isUploading}
              loading={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Choose Files'}
            </Button>

            <p className='text-xs text-neutral-500 mt-2'>
              Supported formats: PDF, JPG, PNG, WEBP, DOC, DOCX (Max 10MB each)
            </p>
          </div>
        </div>
      )}

      {/* Upload Error */}
      {uploadError && (
        <div className='bg-red-50 border border-red-200 rounded-lg p-4'>
          <div className='text-sm text-red-800'>
            <strong>Upload Error:</strong> {uploadError}
          </div>
        </div>
      )}

      {/* Documents List */}
      <div>
        <h4 className='text-base font-medium text-neutral-900 mb-4'>
          Uploaded Documents ({documents.length})
        </h4>

        {documents.length === 0 ? (
          <div className='text-center py-8 text-neutral-500 bg-neutral-50 rounded-lg border border-neutral-200'>
            <File className='w-12 h-12 text-neutral-300 mx-auto mb-2' />
            <p>No documents uploaded yet</p>
            {!disabled && (
              <p className='text-sm mt-1'>
                Upload files using the section above
              </p>
            )}
          </div>
        ) : (
          <div className='space-y-3'>
            {documents.map((document, index) => (
              <div
                key={document.id}
                className='flex items-center justify-between p-4 border border-neutral-200 rounded-lg bg-white'
              >
                <div className='flex items-center space-x-3 flex-1 min-w-0'>
                  <div className='flex-shrink-0 text-neutral-400'>
                    {getFileIcon(document.mimeType)}
                  </div>

                  <div className='flex-1 min-w-0'>
                    <div className='flex items-center space-x-2 mb-1'>
                      <p className='text-sm font-medium text-neutral-900 truncate'>
                        {document.name}
                      </p>
                      <Badge variant='secondary' size='sm'>
                        {getDocumentTypeLabel(document.type)}
                      </Badge>
                    </div>

                    <div className='flex items-center space-x-4 text-xs text-neutral-500'>
                      <span>{formatFileSize(document.fileSize)}</span>
                      <span>
                        Uploaded{' '}
                        {new Date(document.uploadDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className='flex items-center space-x-2 flex-shrink-0'>
                  {/* View/Download button */}
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => window.open(document.url, '_blank')}
                  >
                    <Download className='w-4 h-4' />
                  </Button>

                  {/* Remove button */}
                  {!disabled && (
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      onClick={() => removeDocument(index)}
                      className='text-red-600 hover:text-red-700 hover:bg-red-50'
                    >
                      <X className='w-4 h-4' />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Document Guidelines */}
      <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
        <h4 className='text-sm font-medium text-blue-900 mb-2'>
          Document Upload Guidelines
        </h4>
        <ul className='text-sm text-blue-800 space-y-1'>
          <li>• Ensure documents are clear and legible</li>
          <li>• Remove any sensitive information not relevant to care</li>
          <li>• Upload the most recent versions of insurance cards</li>
          <li>• Include all pages for multi-page documents</li>
          <li>• Verify patient identity on uploaded documents</li>
        </ul>
      </div>

      {/* HIPAA Compliance Notice */}
      <div className='bg-neutral-50 border border-neutral-200 rounded-lg p-4'>
        <h4 className='text-sm font-medium text-neutral-900 mb-2'>
          Privacy & Security
        </h4>
        <p className='text-sm text-neutral-600'>
          All uploaded documents are encrypted and stored securely in compliance
          with HIPAA regulations. Access is restricted to authorized healthcare
          personnel only.
        </p>
      </div>
    </div>
  );
}
