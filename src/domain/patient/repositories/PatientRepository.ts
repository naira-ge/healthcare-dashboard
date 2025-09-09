/**
 * Patient Repository Interface
 * Defines the contract for patient data access without coupling to specific implementations
 */

import { Patient } from '../entities/Patient';
import { PatientId } from '../../shared/value-objects/Id';
import { PatientStatus } from '../value-objects/PatientStatus';

export interface PatientSearchCriteria {
  name?: string;
  email?: string;
  phone?: string;
  status?: PatientStatus;
  ageRange?: { min: number; max: number };
  hasCondition?: string;
  hasAllergy?: string;
  bloodType?: string;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
  assignedTo?: string;
  department?: string;
}

export interface PatientSortOptions {
  field: 'name' | 'age' | 'status' | 'lastVisit' | 'riskScore' | 'createdAt';
  direction: 'asc' | 'desc';
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PatientQueryResult {
  patients: Patient[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/**
 * Repository interface following DDD patterns
 * - Abstract data access concerns
 * - Domain-focused methods
 * - No infrastructure dependencies
 */
export interface PatientRepository {
  /**
   * Find patient by unique identifier
   */
  findById(id: PatientId): Promise<Patient | null>;

  /**
   * Find patients by multiple criteria with pagination and sorting
   */
  findByCriteria(
    criteria: PatientSearchCriteria,
    sort?: PatientSortOptions,
    pagination?: PaginationOptions
  ): Promise<PatientQueryResult>;

  /**
   * Find all patients (use with caution - prefer findByCriteria with pagination)
   */
  findAll(): Promise<Patient[]>;

  /**
   * Search patients by text query (name, email, phone, etc.)
   */
  search(query: string, limit?: number): Promise<Patient[]>;

  /**
   * Find patients requiring immediate attention
   */
  findCriticalPatients(): Promise<Patient[]>;

  /**
   * Find patients assigned to specific staff member
   */
  findByAssignedStaff(staffId: string): Promise<Patient[]>;

  /**
   * Find patients with specific medical conditions
   */
  findByCondition(conditionName: string): Promise<Patient[]>;

  /**
   * Find patients with allergies to specific substances
   */
  findByAllergy(allergen: string): Promise<Patient[]>;

  /**
   * Find patients by blood type for emergency situations
   */
  findByBloodType(bloodType: string): Promise<Patient[]>;

  /**
   * Get patient statistics for dashboard
   */
  getStatistics(): Promise<{
    total: number;
    active: number;
    critical: number;
    byAge: { range: string; count: number }[];
    byCondition: { condition: string; count: number }[];
    recentlyAdded: number;
  }>;

  /**
   * Save new patient
   */
  save(patient: Patient): Promise<void>;

  /**
   * Update existing patient
   */
  update(patient: Patient): Promise<void>;

  /**
   * Delete patient (soft delete - change status to inactive)
   */
  delete(id: PatientId): Promise<void>;

  /**
   * Check if patient exists
   */
  exists(id: PatientId): Promise<boolean>;

  /**
   * Check if email is already in use by another patient
   */
  isEmailTaken(email: string, excludeId?: PatientId): Promise<boolean>;

  /**
   * Bulk operations for data migration or batch processing
   */
  saveBatch(patients: Patient[]): Promise<void>;

  /**
   * Get next available patient ID for specific formatting requirements
   */
  getNextPatientId(): Promise<PatientId>;
}

/**
 * Event-based repository for domain events
 */
export interface PatientEventRepository {
  /**
   * Record domain events for audit and integration
   */
  recordEvent(event: PatientDomainEvent): Promise<void>;

  /**
   * Get patient event history
   */
  getEventHistory(patientId: PatientId): Promise<PatientDomainEvent[]>;
}

/**
 * Domain events for patient aggregate
 */
export interface PatientDomainEvent {
  eventId: string;
  patientId: PatientId;
  eventType: string;
  eventData: Record<string, any>;
  occurredAt: Date;
  userId?: string;
}

/**
 * Specialized queries for business logic
 */
export interface PatientAnalyticsRepository {
  /**
   * Get patient risk analysis
   */
  getRiskAnalysis(): Promise<{
    highRiskPatients: Patient[];
    riskFactors: { factor: string; count: number }[];
    trends: { date: string; riskLevel: string; count: number }[];
  }>;

  /**
   * Get care recommendations analytics
   */
  getCareMetrics(): Promise<{
    averageAge: number;
    conditionDistribution: { condition: string; percentage: number }[];
    statusDistribution: { status: string; count: number }[];
    departmentWorkload: { department: string; patientCount: number }[];
  }>;

  /**
   * Get compliance and quality metrics
   */
  getQualityMetrics(): Promise<{
    dataCompleteness: number;
    recentUpdates: number;
    missingCriticalInfo: Patient[];
    duplicatePotential: {
      patient1: PatientId;
      patient2: PatientId;
      similarity: number;
    }[];
  }>;
}
