/**
 * Patient Application Service
 * Orchestrates domain operations and provides a clean interface for the UI layer
 * Follows DDD Application Service patterns
 */

import { Patient } from '../../domain/patient/entities/Patient';
import { PatientId } from '../../domain/shared/value-objects/Id';
import { PersonName } from '../../domain/shared/value-objects/PersonName';
import {
  Email,
  PhoneNumber,
  Address
} from '../../domain/shared/value-objects/ContactInfo';
import { BloodType } from '../../domain/medical/value-objects/BloodType';
import { PatientStatus } from '../../domain/patient/value-objects/PatientStatus';
import { EmergencyContact } from '../../domain/patient/entities/EmergencyContact';
import { PatientDomainService } from '../../domain/patient/services/PatientDomainService';
import { PatientRepository } from '../../domain/patient/repositories/PatientRepository';

// DTOs for application layer
export interface CreatePatientDTO {
  firstName: string;
  lastName: string;
  middleName?: string;
  preferredName?: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  emergencyContact: {
    firstName: string;
    lastName: string;
    relationship: string;
    phone: string;
    email?: string;
    canMakeMedicalDecisions?: boolean;
  };
  bloodType: string;
  allergies: string[];
  status?: string;
}

export interface UpdatePatientDTO extends Partial<CreatePatientDTO> {
  id: string;
}

export interface PatientSearchDTO {
  query?: string;
  name?: string;
  email?: string;
  status?: string;
  ageMin?: number;
  ageMax?: number;
  bloodType?: string;
  hasAllergy?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PatientSummaryDTO {
  id: string;
  name: string;
  age: number;
  email: string;
  phone: string;
  status: string;
  bloodType: string;
  isCritical: boolean;
  hasActiveConditions: boolean;
  allergiesCount: number;
  lastUpdated: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  careLevel: 'outpatient' | 'observation' | 'inpatient' | 'icu';
}

export interface PatientDetailDTO extends PatientSummaryDTO {
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
    canMakeMedicalDecisions: boolean;
  };
  allergies: string[];
  conditions: Array<{
    name: string;
    severity: string;
    status: string;
    diagnosedDate?: string;
  }>;
  createdAt: string;
  recommendations: {
    immediate: string[];
    shortTerm: string[];
    longTerm: string[];
    preventive: string[];
  };
}

/**
 * Application Service for Patient Operations
 * - Orchestrates domain operations
 * - Handles transaction boundaries
 * - Converts between DTOs and domain objects
 * - Provides error handling and validation
 */
export class PatientApplicationService {
  constructor(private patientRepository: PatientRepository) {}

  /**
   * Create a new patient with full validation and business rules
   */
  async createPatient(dto: CreatePatientDTO): Promise<PatientSummaryDTO> {
    // Input validation
    this.validateCreatePatientDTO(dto);

    // Check for duplicate email
    const emailExists = await this.patientRepository.isEmailTaken(dto.email);
    if (emailExists) {
      throw new Error(`Email ${dto.email} is already in use`);
    }

    // Convert DTO to domain objects
    const name = PersonName.create({
      firstName: dto.firstName,
      lastName: dto.lastName,
      middleName: dto.middleName,
      preferredName: dto.preferredName
    });

    const email = Email.create(dto.email);
    const phone = PhoneNumber.create(dto.phone);
    const address = Address.create(dto.address);
    const bloodType = BloodType.create(dto.bloodType);
    const status = PatientStatus.create((dto.status as any) || 'active');

    const emergencyContact = EmergencyContact.create({
      name: PersonName.create({
        firstName: dto.emergencyContact.firstName,
        lastName: dto.emergencyContact.lastName
      }),
      relationship: dto.emergencyContact.relationship as any,
      phone: PhoneNumber.create(dto.emergencyContact.phone),
      email: dto.emergencyContact.email
        ? Email.create(dto.emergencyContact.email)
        : undefined,
      isPrimary: true,
      canMakeMedicalDecisions:
        dto.emergencyContact.canMakeMedicalDecisions ?? false
    });

    // Create patient domain object
    const patient = Patient.create({
      name,
      dateOfBirth: new Date(dto.dateOfBirth),
      email,
      phone,
      address,
      emergencyContact,
      bloodType,
      conditions: [],
      allergies: dto.allergies,
      status
    });

    // Add allergies with domain validation
    for (const allergy of dto.allergies) {
      patient.addAllergy(allergy);
    }

    // Save patient
    await this.patientRepository.save(patient);

    return this.mapToSummaryDTO(patient);
  }

  /**
   * Update existing patient
   */
  async updatePatient(dto: UpdatePatientDTO): Promise<PatientSummaryDTO> {
    const patientId = PatientId.create(dto.id);
    const existingPatient = await this.patientRepository.findById(patientId);

    if (!existingPatient) {
      throw new Error(`Patient not found: ${dto.id}`);
    }

    // Create updated patient with business rule validation
    let updatedPatient = existingPatient;

    if (dto.firstName || dto.lastName || dto.middleName || dto.preferredName) {
      const name = PersonName.create({
        firstName: dto.firstName || existingPatient.name.firstName,
        lastName: dto.lastName || existingPatient.name.lastName,
        middleName: dto.middleName ?? existingPatient.name.middleName,
        preferredName: dto.preferredName ?? existingPatient.name.preferredName
      });
      updatedPatient.updateName(name);
    }

    if (dto.email || dto.phone || dto.address) {
      const email = dto.email ? Email.create(dto.email) : existingPatient.email;
      const phone = dto.phone
        ? PhoneNumber.create(dto.phone)
        : existingPatient.phone;
      const address = dto.address
        ? Address.create(dto.address)
        : existingPatient.address;

      updatedPatient.updateContactInfo(email, phone, address);
    }

    if (dto.status) {
      const newStatus = PatientStatus.create(dto.status as any);
      updatedPatient.updateStatus(newStatus);
    }

    await this.patientRepository.update(updatedPatient);
    return this.mapToSummaryDTO(updatedPatient);
  }

  /**
   * Get patient by ID with full details
   */
  async getPatientById(id: string): Promise<PatientDetailDTO | null> {
    const patientId = PatientId.create(id);
    const patient = await this.patientRepository.findById(patientId);

    if (!patient) {
      return null;
    }

    return this.mapToDetailDTO(patient);
  }

  /**
   * Search patients with advanced criteria
   */
  async searchPatients(searchDTO: PatientSearchDTO): Promise<{
    patients: PatientSummaryDTO[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  }> {
    const criteria = {
      name: searchDTO.name,
      email: searchDTO.email,
      status: searchDTO.status
        ? PatientStatus.create(searchDTO.status as any)
        : undefined,
      ageRange:
        searchDTO.ageMin !== undefined || searchDTO.ageMax !== undefined
          ? {
              min: searchDTO.ageMin || 0,
              max: searchDTO.ageMax || 150
            }
          : undefined,
      bloodType: searchDTO.bloodType,
      hasAllergy: searchDTO.hasAllergy
    };

    const sortOptions = searchDTO.sortBy
      ? {
          field: searchDTO.sortBy as any,
          direction: (searchDTO.sortOrder || 'asc') as 'asc' | 'desc'
        }
      : undefined;

    const pagination = {
      page: searchDTO.page || 1,
      limit: searchDTO.limit || 20
    };

    const result = await this.patientRepository.findByCriteria(
      criteria,
      sortOptions,
      pagination
    );

    return {
      patients: result.patients.map((p) => this.mapToSummaryDTO(p)),
      total: result.total,
      page: result.page,
      limit: result.limit,
      hasMore: result.hasMore
    };
  }

  /**
   * Get critical patients requiring immediate attention
   */
  async getCriticalPatients(): Promise<PatientSummaryDTO[]> {
    const criticalPatients =
      await this.patientRepository.findCriticalPatients();
    return criticalPatients.map((p) => this.mapToSummaryDTO(p));
  }

  /**
   * Add allergy to patient with validation
   */
  async addPatientAllergy(patientId: string, allergy: string): Promise<void> {
    const id = PatientId.create(patientId);
    const patient = await this.patientRepository.findById(id);

    if (!patient) {
      throw new Error(`Patient not found: ${patientId}`);
    }

    patient.addAllergy(allergy);
    await this.patientRepository.update(patient);
  }

  /**
   * Remove allergy from patient
   */
  async removePatientAllergy(
    patientId: string,
    allergy: string
  ): Promise<void> {
    const id = PatientId.create(patientId);
    const patient = await this.patientRepository.findById(id);

    if (!patient) {
      throw new Error(`Patient not found: ${patientId}`);
    }

    patient.removeAllergy(allergy);
    await this.patientRepository.update(patient);
  }

  /**
   * Check medication safety for patient
   */
  async checkMedicationSafety(
    patientId: string,
    medication: string
  ): Promise<{
    isContraindicated: boolean;
    allergyConflicts: any[];
    drugInteractions: any[];
    recommendations: string[];
  }> {
    const id = PatientId.create(patientId);
    const patient = await this.patientRepository.findById(id);

    if (!patient) {
      throw new Error(`Patient not found: ${patientId}`);
    }

    return PatientDomainService.checkMedicationSafety(patient, medication);
  }

  /**
   * Get dashboard statistics
   */
  async getDashboardStatistics(): Promise<{
    total: number;
    active: number;
    critical: number;
    byAge: { range: string; count: number }[];
    byCondition: { condition: string; count: number }[];
    recentlyAdded: number;
  }> {
    return await this.patientRepository.getStatistics();
  }

  /**
   * Soft delete patient (deactivate)
   */
  async deactivatePatient(patientId: string, reason?: string): Promise<void> {
    const id = PatientId.create(patientId);
    const patient = await this.patientRepository.findById(id);

    if (!patient) {
      throw new Error(`Patient not found: ${patientId}`);
    }

    const inactiveStatus = PatientStatus.create('inactive', reason);
    patient.updateStatus(inactiveStatus);
    await this.patientRepository.update(patient);
  }

  // Private helper methods
  private validateCreatePatientDTO(dto: CreatePatientDTO): void {
    if (!dto.firstName?.trim()) throw new Error('First name is required');
    if (!dto.lastName?.trim()) throw new Error('Last name is required');
    if (!dto.email?.trim()) throw new Error('Email is required');
    if (!dto.phone?.trim()) throw new Error('Phone is required');
    if (!dto.dateOfBirth) throw new Error('Date of birth is required');
    if (!dto.bloodType?.trim()) throw new Error('Blood type is required');

    // Validate date of birth
    const birthDate = new Date(dto.dateOfBirth);
    if (isNaN(birthDate.getTime())) {
      throw new Error('Invalid date of birth');
    }
    if (birthDate > new Date()) {
      throw new Error('Date of birth cannot be in the future');
    }

    // Validate address
    if (!dto.address?.street?.trim())
      throw new Error('Street address is required');
    if (!dto.address?.city?.trim()) throw new Error('City is required');
    if (!dto.address?.state?.trim()) throw new Error('State is required');
    if (!dto.address?.zipCode?.trim()) throw new Error('ZIP code is required');

    // Validate emergency contact
    if (!dto.emergencyContact?.firstName?.trim())
      throw new Error('Emergency contact first name is required');
    if (!dto.emergencyContact?.lastName?.trim())
      throw new Error('Emergency contact last name is required');
    if (!dto.emergencyContact?.phone?.trim())
      throw new Error('Emergency contact phone is required');
    if (!dto.emergencyContact?.relationship?.trim())
      throw new Error('Emergency contact relationship is required');
  }

  private mapToSummaryDTO(patient: Patient): PatientSummaryDTO {
    const riskAnalysis = PatientDomainService.calculateRiskScore(patient);
    const careLevel = PatientDomainService.determineCareLevel(patient);

    return {
      id: patient.id.value,
      name: patient.name.fullName,
      age: patient.age,
      email: patient.email.value,
      phone: patient.phone.formatted,
      status: patient.status.value,
      bloodType: patient.bloodType.value,
      isCritical: patient.isCritical,
      hasActiveConditions: patient.hasActiveConditions,
      allergiesCount: patient.allergies.length,
      lastUpdated: patient.updatedAt.toISOString(),
      riskLevel: riskAnalysis.riskLevel,
      careLevel: careLevel.level
    };
  }

  private mapToDetailDTO(patient: Patient): PatientDetailDTO {
    const summary = this.mapToSummaryDTO(patient);
    const recommendations =
      PatientDomainService.generateCareRecommendations(patient);

    return {
      ...summary,
      address: patient.address.toPlainObject(),
      emergencyContact: {
        name: patient.emergencyContact.name.fullName,
        relationship: patient.emergencyContact.relationship,
        phone: patient.emergencyContact.phone.formatted,
        email: patient.emergencyContact.email?.value,
        canMakeMedicalDecisions:
          patient.emergencyContact.canMakeMedicalDecisions
      },
      allergies: [...patient.allergies],
      conditions: patient.conditions.map((condition) => ({
        name: condition.name,
        severity: condition.severity,
        status: condition.status,
        diagnosedDate: condition.diagnosedDate?.toISOString()
      })),
      createdAt: patient.createdAt.toISOString(),
      recommendations
    };
  }
}
