/**
 * Patient Aggregate Root
 * Represents a patient with rich domain logic and business rules
 */

import { PatientId } from '../../shared/value-objects/Id';
import { PersonName } from '../../shared/value-objects/PersonName';
import {
  Email,
  PhoneNumber,
  Address
} from '../../shared/value-objects/ContactInfo';
import { BloodType } from '../../medical/value-objects/BloodType';
import { MedicalCondition } from '../../medical/value-objects/MedicalCondition';
import { EmergencyContact } from './EmergencyContact';
import { InsuranceInfo } from './InsuranceInfo';
import { PatientStatus } from '../value-objects/PatientStatus';

export interface PatientProps {
  id: PatientId;
  name: PersonName;
  dateOfBirth: Date;
  email: Email;
  phone: PhoneNumber;
  address: Address;
  emergencyContact: EmergencyContact;
  bloodType: BloodType;
  conditions: MedicalCondition[];
  allergies: string[];
  status: PatientStatus;
  insurance?: InsuranceInfo;
  createdAt: Date;
  updatedAt: Date;
}

export class Patient {
  private readonly _id: PatientId;
  private _name: PersonName;
  private readonly _dateOfBirth: Date;
  private _email: Email;
  private _phone: PhoneNumber;
  private _address: Address;
  private _emergencyContact: EmergencyContact;
  private _bloodType: BloodType;
  private _conditions: MedicalCondition[];
  private _allergies: string[];
  private _status: PatientStatus;
  private _insurance?: InsuranceInfo;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: PatientProps) {
    this.validateProps(props);

    this._id = props.id;
    this._name = props.name;
    this._dateOfBirth = props.dateOfBirth;
    this._email = props.email;
    this._phone = props.phone;
    this._address = props.address;
    this._emergencyContact = props.emergencyContact;
    this._bloodType = props.bloodType;
    this._conditions = [...props.conditions];
    this._allergies = [...props.allergies];
    this._status = props.status;
    this._insurance = props.insurance;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(
    props: Omit<PatientProps, 'id' | 'createdAt' | 'updatedAt'>
  ): Patient {
    const now = new Date();
    return new Patient({
      ...props,
      id: PatientId.generate(),
      createdAt: now,
      updatedAt: now
    });
  }

  static reconstitute(props: PatientProps): Patient {
    return new Patient(props);
  }

  private validateProps(props: PatientProps): void {
    // Business rule: Patient must be at least born
    if (props.dateOfBirth > new Date()) {
      throw new Error('Date of birth cannot be in the future');
    }

    // Business rule: Patient cannot be more than 150 years old
    const age = this.calculateAge(props.dateOfBirth);
    if (age > 150) {
      throw new Error('Patient age cannot exceed 150 years');
    }

    // Business rule: Minors must have emergency contact
    if (age < 18 && !props.emergencyContact) {
      throw new Error('Emergency contact is required for patients under 18');
    }

    // Business rule: Active patients must have current contact information
    if (props.status.isActive() && (!props.email || !props.phone)) {
      throw new Error('Active patients must have valid email and phone number');
    }
  }

  private calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }

  // Getters
  get id(): PatientId {
    return this._id;
  }

  get name(): PersonName {
    return this._name;
  }

  get dateOfBirth(): Date {
    return this._dateOfBirth;
  }

  get age(): number {
    return this.calculateAge(this._dateOfBirth);
  }

  get email(): Email {
    return this._email;
  }

  get phone(): PhoneNumber {
    return this._phone;
  }

  get address(): Address {
    return this._address;
  }

  get emergencyContact(): EmergencyContact {
    return this._emergencyContact;
  }

  get bloodType(): BloodType {
    return this._bloodType;
  }

  get conditions(): readonly MedicalCondition[] {
    return this._conditions;
  }

  get allergies(): readonly string[] {
    return this._allergies;
  }

  get status(): PatientStatus {
    return this._status;
  }

  get insurance(): InsuranceInfo | undefined {
    return this._insurance;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Business logic methods
  get isMinor(): boolean {
    return this.age < 18;
  }

  get isActive(): boolean {
    return this._status.isActive();
  }

  get isCritical(): boolean {
    return this._status.isCritical() || this.hasCriticalConditions();
  }

  get hasCriticalConditions(): boolean {
    return this._conditions.some((condition) => condition.isCritical);
  }

  get hasAllergies(): boolean {
    return this._allergies.length > 0;
  }

  get hasActiveConditions(): boolean {
    return this._conditions.some((condition) => condition.isActive);
  }

  get requiresImmediateAttention(): boolean {
    return (
      this.isCritical ||
      this._conditions.some((condition) => condition.requiresImmediateAttention)
    );
  }

  // Domain operations
  updateContactInfo(email: Email, phone: PhoneNumber, address: Address): void {
    this._email = email;
    this._phone = phone;
    this._address = address;
    this._updatedAt = new Date();
  }

  updateEmergencyContact(emergencyContact: EmergencyContact): void {
    this._emergencyContact = emergencyContact;
    this._updatedAt = new Date();
  }

  updateName(name: PersonName): void {
    this._name = name;
    this._updatedAt = new Date();
  }

  addCondition(condition: MedicalCondition): void {
    // Business rule: Cannot add duplicate active conditions
    const existingCondition = this._conditions.find(
      (c) => c.name === condition.name && c.isActive
    );

    if (existingCondition) {
      throw new Error(
        `Patient already has active condition: ${condition.name}`
      );
    }

    this._conditions.push(condition);
    this._updatedAt = new Date();

    // Auto-update status if critical condition added
    if (condition.isCritical && this._status.isActive()) {
      this._status = PatientStatus.create('critical');
    }
  }

  removeCondition(conditionName: string): void {
    const index = this._conditions.findIndex((c) => c.name === conditionName);
    if (index === -1) {
      throw new Error(`Condition not found: ${conditionName}`);
    }

    this._conditions.splice(index, 1);
    this._updatedAt = new Date();
  }

  addAllergy(allergy: string): void {
    if (!allergy?.trim()) {
      throw new Error('Allergy name cannot be empty');
    }

    const normalizedAllergy = allergy.trim().toLowerCase();
    const existingAllergy = this._allergies.find(
      (a) => a.toLowerCase() === normalizedAllergy
    );

    if (existingAllergy) {
      throw new Error(`Patient already has allergy: ${allergy}`);
    }

    this._allergies.push(allergy.trim());
    this._updatedAt = new Date();
  }

  removeAllergy(allergy: string): void {
    const index = this._allergies.findIndex(
      (a) => a.toLowerCase() === allergy.toLowerCase()
    );

    if (index === -1) {
      throw new Error(`Allergy not found: ${allergy}`);
    }

    this._allergies.splice(index, 1);
    this._updatedAt = new Date();
  }

  updateStatus(status: PatientStatus): void {
    // Business rule: Cannot reactivate patient with critical conditions without medical approval
    if (
      status.isActive() &&
      this.hasCriticalConditions &&
      this._status.isCritical()
    ) {
      throw new Error(
        'Cannot activate patient with critical conditions without medical clearance'
      );
    }

    this._status = status;
    this._updatedAt = new Date();
  }

  updateInsurance(insurance: InsuranceInfo): void {
    this._insurance = insurance;
    this._updatedAt = new Date();
  }

  removeInsurance(): void {
    this._insurance = undefined;
    this._updatedAt = new Date();
  }

  /**
   * Check if patient can be assigned to a specific medical staff member
   */
  canBeAssignedTo(staffRole: string, staffDepartment?: string): boolean {
    // Business rule: Critical patients can only be assigned to doctors
    if (this.isCritical && staffRole !== 'doctor') {
      return false;
    }

    // Business rule: Minors should be assigned to pediatric staff when available
    if (this.isMinor && staffDepartment && staffDepartment !== 'pediatrics') {
      return false;
    }

    return true;
  }

  /**
   * Get patient summary for display
   */
  getSummary(): string {
    const criticalFlag = this.isCritical ? ' [CRITICAL]' : '';
    const ageInfo = this.isMinor ? ` (${this.age}y, Minor)` : ` (${this.age}y)`;

    return `${this.name.fullName}${ageInfo}${criticalFlag}`;
  }

  equals(other: Patient): boolean {
    return this._id.equals(other._id);
  }

  toString(): string {
    return this.getSummary();
  }
}
