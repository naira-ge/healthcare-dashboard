import { z } from 'zod';

// Address validation schema
export const addressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z
    .string()
    .min(2, 'State is required')
    .max(2, 'State must be 2 characters'),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code format'),
  country: z.string().min(1, 'Country is required'),
});

// Emergency contact validation schema
export const emergencyContactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  relationship: z.string().min(1, 'Relationship is required'),
  phone: z
    .string()
    .regex(/^[+]?[1-9][\d]{0,15}$/, 'Invalid phone number format'),
  email: z.string().email('Invalid email format').optional().or(z.literal('')),
});

// Medication validation schema
export const medicationSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Medication name is required'),
  dosage: z.string().min(1, 'Dosage is required'),
  frequency: z.string().min(1, 'Frequency is required'),
  prescribedBy: z.string().min(1, 'Prescribing doctor is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  isActive: z.boolean(),
});

// Insurance info validation schema
export const insuranceInfoSchema = z.object({
  provider: z.string().min(1, 'Insurance provider is required'),
  policyNumber: z.string().min(1, 'Policy number is required'),
  groupNumber: z.string().optional(),
  effectiveDate: z.string().min(1, 'Effective date is required'),
  expirationDate: z.string().optional(),
  copay: z.number().min(0, 'Copay must be positive'),
  deductible: z.number().min(0, 'Deductible must be positive'),
});

// Document validation schema
export const documentSchema = z.object({
  id: z.string(),
  type: z.enum([
    'medical_record',
    'insurance_card',
    'photo_id',
    'test_result',
    'other',
  ]),
  name: z.string().min(1, 'Document name is required'),
  uploadDate: z.string(),
  fileSize: z.number().positive('File size must be positive'),
  mimeType: z.string().min(1, 'MIME type is required'),
  url: z.string().url('Invalid URL format'),
});

// Medical info validation schema
export const medicalInfoSchema = z.object({
  allergies: z.array(z.string()),
  currentMedications: z.array(medicationSchema),
  conditions: z.array(z.string()),
  bloodType: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
  lastVisit: z.string().min(1, 'Last visit date is required'),
  status: z.enum(['active', 'inactive', 'critical']),
});

// Main patient validation schema
export const patientSchema = z.object({
  id: z.string(),
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name too long'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name too long'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  email: z.string().email('Invalid email format'),
  phone: z
    .string()
    .regex(/^[+]?[1-9][\d]{0,15}$/, 'Invalid phone number format'),
  address: addressSchema,
  emergencyContact: emergencyContactSchema,
  medicalInfo: medicalInfoSchema,
  insurance: insuranceInfoSchema,
  documents: z.array(documentSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// Patient form validation schema (without id, createdAt, updatedAt)
export const patientFormSchema = patientSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Login validation schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

// Search filters validation schema
export const patientFiltersSchema = z.object({
  search: z.string().optional(),
  status: z.enum(['active', 'inactive', 'critical', 'all']).optional(),
  dateRange: z
    .object({
      start: z.string(),
      end: z.string(),
    })
    .optional(),
  bloodType: z.string().optional(),
});

// Pagination validation schema
export const paginationSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive().max(100),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

// Form step validation
export const validateFormStep = (
  step: number,
  data: Partial<z.infer<typeof patientFormSchema>>
) => {
  switch (step) {
    case 1: // Personal Information
      return z
        .object({
          firstName: z.string().min(1, 'First name is required'),
          lastName: z.string().min(1, 'Last name is required'),
          dateOfBirth: z.string().min(1, 'Date of birth is required'),
          email: z.string().email('Invalid email format'),
          phone: z
            .string()
            .regex(/^[+]?[1-9][\d]{0,15}$/, 'Invalid phone number'),
          address: addressSchema,
        })
        .safeParse(data);

    case 2: // Emergency Contact
      return z
        .object({
          emergencyContact: emergencyContactSchema,
        })
        .safeParse(data);

    case 3: // Medical Information
      return z
        .object({
          medicalInfo: medicalInfoSchema.omit({
            lastVisit: true,
            status: true,
          }),
        })
        .safeParse(data);

    case 4: // Insurance Information
      return z
        .object({
          insurance: insuranceInfoSchema,
        })
        .safeParse(data);

    default:
      return { success: true } as const;
  }
};

// Type exports
export type PatientFormData = z.infer<typeof patientFormSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type PatientFiltersData = z.infer<typeof patientFiltersSchema>;
export type PaginationData = z.infer<typeof paginationSchema>;
