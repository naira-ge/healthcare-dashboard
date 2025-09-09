/**
 * In-Memory Patient Repository Implementation
 * Infrastructure adapter that implements the domain repository interface
 * This bridges the domain layer with the current mock data implementation
 */

import { Patient } from '../../domain/patient/entities/Patient';
import { PatientId } from '../../domain/shared/value-objects/Id';
import { PatientStatus } from '../../domain/patient/value-objects/PatientStatus';
import { PersonName } from '../../domain/shared/value-objects/PersonName';
import {
  Email,
  PhoneNumber,
  Address
} from '../../domain/shared/value-objects/ContactInfo';
import { BloodType } from '../../domain/medical/value-objects/BloodType';
import { EmergencyContact } from '../../domain/patient/entities/EmergencyContact';
import {
  PatientRepository,
  PatientSearchCriteria,
  PatientSortOptions,
  PaginationOptions,
  PatientQueryResult
} from '../../domain/patient/repositories/PatientRepository';

// Import existing types for compatibility
import { Patient as LegacyPatient } from '../../types/patient';
import { generateMockPatients } from '../../data/mockPatients';

/**
 * Adapter that converts between domain objects and legacy data structures
 */
export class InMemoryPatientRepository implements PatientRepository {
  private patients: Map<string, Patient> = new Map();
  private initialized = false;

  private async ensureInitialized(): Promise<void> {
    if (this.initialized) return;

    // Load existing mock data and convert to domain objects
    const legacyPatients = generateMockPatients(1000);

    for (const legacyPatient of legacyPatients) {
      try {
        const domainPatient = this.convertLegacyToDomain(legacyPatient);
        this.patients.set(domainPatient.id.value, domainPatient);
      } catch (error) {
        console.warn(
          `Failed to convert legacy patient ${legacyPatient.id}:`,
          error
        );
      }
    }

    this.initialized = true;
  }

  private convertLegacyToDomain(legacy: LegacyPatient): Patient {
    // Convert legacy patient to domain patient
    const patientId = PatientId.create(legacy.id);

    const name = PersonName.create({
      firstName: legacy.firstName,
      lastName: legacy.lastName
    });

    const email = Email.create(legacy.email);
    const phone = PhoneNumber.create(legacy.phone);
    const address = Address.create(legacy.address);

    const bloodType = BloodType.create(legacy.medicalInfo.bloodType);
    const status = PatientStatus.create(legacy.medicalInfo.status);

    // Create emergency contact
    const emergencyContact = EmergencyContact.create({
      name: PersonName.create({
        firstName: legacy.emergencyContact.name.split(' ')[0] || 'Unknown',
        lastName:
          legacy.emergencyContact.name.split(' ').slice(1).join(' ') ||
          'Contact'
      }),
      relationship: legacy.emergencyContact.relationship as any,
      phone: PhoneNumber.create(legacy.emergencyContact.phone),
      email: legacy.emergencyContact.email
        ? Email.create(legacy.emergencyContact.email)
        : undefined,
      isPrimary: true,
      canMakeMedicalDecisions: ['spouse', 'parent', 'guardian'].includes(
        legacy.emergencyContact.relationship
      )
    });

    return Patient.reconstitute({
      id: patientId,
      name,
      dateOfBirth: new Date(legacy.dateOfBirth),
      email,
      phone,
      address,
      emergencyContact,
      bloodType,
      conditions: [], // Would convert legacy conditions to domain objects
      allergies: legacy.medicalInfo.allergies,
      status,
      createdAt: new Date(legacy.createdAt),
      updatedAt: new Date(legacy.updatedAt)
    });
  }

  async findById(id: PatientId): Promise<Patient | null> {
    await this.ensureInitialized();
    return this.patients.get(id.value) || null;
  }

  async findByCriteria(
    criteria: PatientSearchCriteria,
    sort?: PatientSortOptions,
    pagination?: PaginationOptions
  ): Promise<PatientQueryResult> {
    await this.ensureInitialized();

    let results = Array.from(this.patients.values());

    // Apply filters
    if (criteria.name) {
      const nameQuery = criteria.name.toLowerCase();
      results = results.filter((p) =>
        p.name.fullName.toLowerCase().includes(nameQuery)
      );
    }

    if (criteria.email) {
      results = results.filter((p) =>
        p.email.value.toLowerCase().includes(criteria.email!.toLowerCase())
      );
    }

    if (criteria.status) {
      results = results.filter((p) => p.status.equals(criteria.status!));
    }

    if (criteria.ageRange) {
      results = results.filter(
        (p) =>
          p.age >= criteria.ageRange!.min && p.age <= criteria.ageRange!.max
      );
    }

    if (criteria.hasAllergy) {
      results = results.filter((p) =>
        p.allergies.some((allergy) =>
          allergy.toLowerCase().includes(criteria.hasAllergy!.toLowerCase())
        )
      );
    }

    if (criteria.bloodType) {
      results = results.filter((p) => p.bloodType.value === criteria.bloodType);
    }

    // Apply sorting
    if (sort) {
      results.sort((a, b) => {
        let comparison = 0;

        switch (sort.field) {
          case 'name':
            comparison = a.name.fullName.localeCompare(b.name.fullName);
            break;
          case 'age':
            comparison = a.age - b.age;
            break;
          case 'status':
            comparison =
              a.status.getPriorityLevel() - b.status.getPriorityLevel();
            break;
          case 'createdAt':
            comparison = a.createdAt.getTime() - b.createdAt.getTime();
            break;
          default:
            comparison = 0;
        }

        return sort.direction === 'desc' ? -comparison : comparison;
      });
    }

    // Apply pagination
    const total = results.length;
    if (pagination) {
      const start = (pagination.page - 1) * pagination.limit;
      const end = start + pagination.limit;
      results = results.slice(start, end);
    }

    return {
      patients: results,
      total,
      page: pagination?.page || 1,
      limit: pagination?.limit || total,
      hasMore: pagination ? pagination.page * pagination.limit < total : false
    };
  }

  async findAll(): Promise<Patient[]> {
    await this.ensureInitialized();
    return Array.from(this.patients.values());
  }

  async search(query: string, limit = 50): Promise<Patient[]> {
    const criteria: PatientSearchCriteria = {
      name: query
    };

    const result = await this.findByCriteria(criteria, undefined, {
      page: 1,
      limit
    });
    return result.patients;
  }

  async findCriticalPatients(): Promise<Patient[]> {
    await this.ensureInitialized();
    return Array.from(this.patients.values()).filter((p) => p.isCritical);
  }

  async findByAssignedStaff(staffId: string): Promise<Patient[]> {
    // This would typically involve looking up patient assignments
    // For now, return empty array as this feature isn't in the legacy model
    return [];
  }

  async findByCondition(conditionName: string): Promise<Patient[]> {
    await this.ensureInitialized();
    return Array.from(this.patients.values()).filter((p) =>
      p.conditions.some((condition) =>
        condition.name.toLowerCase().includes(conditionName.toLowerCase())
      )
    );
  }

  async findByAllergy(allergen: string): Promise<Patient[]> {
    await this.ensureInitialized();
    return Array.from(this.patients.values()).filter((p) =>
      p.allergies.some((allergy) =>
        allergy.toLowerCase().includes(allergen.toLowerCase())
      )
    );
  }

  async findByBloodType(bloodType: string): Promise<Patient[]> {
    await this.ensureInitialized();
    return Array.from(this.patients.values()).filter(
      (p) => p.bloodType.value === bloodType
    );
  }

  async getStatistics(): Promise<{
    total: number;
    active: number;
    critical: number;
    byAge: { range: string; count: number }[];
    byCondition: { condition: string; count: number }[];
    recentlyAdded: number;
  }> {
    await this.ensureInitialized();

    const allPatients = Array.from(this.patients.values());
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const ageRanges = [
      { range: '0-17', min: 0, max: 17 },
      { range: '18-35', min: 18, max: 35 },
      { range: '36-50', min: 36, max: 50 },
      { range: '51-65', min: 51, max: 65 },
      { range: '65+', min: 65, max: 150 }
    ];

    const byAge = ageRanges.map((range) => ({
      range: range.range,
      count: allPatients.filter((p) => p.age >= range.min && p.age <= range.max)
        .length
    }));

    return {
      total: allPatients.length,
      active: allPatients.filter((p) => p.isActive).length,
      critical: allPatients.filter((p) => p.isCritical).length,
      byAge,
      byCondition: [], // Would aggregate condition data
      recentlyAdded: allPatients.filter((p) => p.createdAt > weekAgo).length
    };
  }

  async save(patient: Patient): Promise<void> {
    await this.ensureInitialized();
    this.patients.set(patient.id.value, patient);
  }

  async update(patient: Patient): Promise<void> {
    await this.ensureInitialized();
    if (!this.patients.has(patient.id.value)) {
      throw new Error(`Patient not found: ${patient.id.value}`);
    }
    this.patients.set(patient.id.value, patient);
  }

  async delete(id: PatientId): Promise<void> {
    await this.ensureInitialized();
    const patient = this.patients.get(id.value);
    if (!patient) {
      throw new Error(`Patient not found: ${id.value}`);
    }

    // Soft delete by changing status to inactive
    const inactiveStatus = PatientStatus.create(
      'inactive',
      'Patient record deactivated'
    );
    const updatedPatient = Patient.reconstitute({
      id: patient.id,
      name: patient.name,
      dateOfBirth: patient.dateOfBirth,
      email: patient.email,
      phone: patient.phone,
      address: patient.address,
      emergencyContact: patient.emergencyContact,
      bloodType: patient.bloodType,
      conditions: [...patient.conditions],
      allergies: [...patient.allergies],
      status: inactiveStatus,
      insurance: patient.insurance,
      createdAt: patient.createdAt,
      updatedAt: new Date()
    });

    this.patients.set(id.value, updatedPatient);
  }

  async exists(id: PatientId): Promise<boolean> {
    await this.ensureInitialized();
    return this.patients.has(id.value);
  }

  async isEmailTaken(email: string, excludeId?: PatientId): Promise<boolean> {
    await this.ensureInitialized();
    const allPatients = Array.from(this.patients.values());
    return allPatients.some(
      (p) =>
        p.email.value.toLowerCase() === email.toLowerCase() &&
        (!excludeId || !p.id.equals(excludeId))
    );
  }

  async saveBatch(patients: Patient[]): Promise<void> {
    await this.ensureInitialized();
    for (const patient of patients) {
      this.patients.set(patient.id.value, patient);
    }
  }

  async getNextPatientId(): Promise<PatientId> {
    return PatientId.generate();
  }
}
