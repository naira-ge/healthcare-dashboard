// Healthcare Dashboard - Patient Type Definitions
// Following exact interfaces from take-home task requirements

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  startDate: string;
  endDate?: string;
  isActive: boolean;
}

export interface InsuranceInfo {
  provider: string;
  policyNumber: string;
  groupNumber?: string;
  effectiveDate: string;
  expirationDate?: string;
  copay: number;
  deductible: number;
}

export interface Document {
  id: string;
  type:
    | 'medical_record'
    | 'insurance_card'
    | 'photo_id'
    | 'test_result'
    | 'other';
  name: string;
  uploadDate: string;
  fileSize: number;
  mimeType: string;
  url: string;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  address: Address;
  emergencyContact: EmergencyContact;
  medicalInfo: {
    allergies: string[];
    currentMedications: Medication[];
    conditions: string[];
    bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
    lastVisit: string;
    status: 'active' | 'inactive' | 'critical';
  };
  insurance: InsuranceInfo;
  documents: Document[];
  createdAt: string;
  updatedAt: string;
}

// Additional types for UI components
export interface PatientSummary {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  lastVisit: string;
  status: 'active' | 'inactive' | 'critical';
  bloodType: string;
}

export interface PatientFilters {
  search?: string;
  status?: 'active' | 'inactive' | 'critical' | 'all';
  dateRange?: {
    start: string;
    end: string;
  };
  bloodType?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form types
export type PatientFormData = Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>;

export interface FormStep {
  id: string;
  title: string;
  description: string;
  fields: string[];
  isValid: boolean;
}

export interface ValidationErrors {
  [key: string]: string | string[];
}
