/**
 * Patient Status Value Object
 * Represents patient status with business rules and transitions
 */

export type PatientStatusValue =
  | 'active'
  | 'inactive'
  | 'critical'
  | 'discharged'
  | 'deceased';

export class PatientStatus {
  private readonly _value: PatientStatusValue;
  private readonly _notes?: string;
  private readonly _changedAt: Date;

  private constructor(
    value: PatientStatusValue,
    notes?: string,
    changedAt?: Date
  ) {
    this._value = value;
    this._notes = notes?.trim();
    this._changedAt = changedAt || new Date();
  }

  static create(value: PatientStatusValue, notes?: string): PatientStatus {
    return new PatientStatus(value, notes);
  }

  static fromExisting(
    value: PatientStatusValue,
    notes?: string,
    changedAt?: Date
  ): PatientStatus {
    return new PatientStatus(value, notes, changedAt);
  }

  get value(): PatientStatusValue {
    return this._value;
  }

  get notes(): string | undefined {
    return this._notes;
  }

  get changedAt(): Date {
    return this._changedAt;
  }

  isActive(): boolean {
    return this._value === 'active';
  }

  isInactive(): boolean {
    return this._value === 'inactive';
  }

  isCritical(): boolean {
    return this._value === 'critical';
  }

  isDischarged(): boolean {
    return this._value === 'discharged';
  }

  isDeceased(): boolean {
    return this._value === 'deceased';
  }

  /**
   * Check if status allows medical treatment
   */
  allowsMedicalTreatment(): boolean {
    return this._value === 'active' || this._value === 'critical';
  }

  /**
   * Check if status allows appointment scheduling
   */
  allowsAppointmentScheduling(): boolean {
    return this._value === 'active' || this._value === 'critical';
  }

  /**
   * Check if status requires immediate attention
   */
  requiresImmediateAttention(): boolean {
    return this._value === 'critical';
  }

  /**
   * Get valid status transitions from current status
   */
  getValidTransitions(): PatientStatusValue[] {
    switch (this._value) {
      case 'active':
        return ['inactive', 'critical', 'discharged', 'deceased'];
      case 'inactive':
        return ['active', 'discharged', 'deceased'];
      case 'critical':
        return ['active', 'discharged', 'deceased'];
      case 'discharged':
        return ['active', 'deceased'];
      case 'deceased':
        return []; // Final state
      default:
        return [];
    }
  }

  /**
   * Check if transition to new status is valid
   */
  canTransitionTo(newStatus: PatientStatusValue): boolean {
    return this.getValidTransitions().includes(newStatus);
  }

  /**
   * Create new status with transition validation
   */
  transitionTo(newStatus: PatientStatusValue, notes?: string): PatientStatus {
    if (!this.canTransitionTo(newStatus)) {
      throw new Error(
        `Invalid status transition from ${this._value} to ${newStatus}`
      );
    }

    // Business rule: Status changes to deceased are final and require notes
    if (newStatus === 'deceased' && !notes?.trim()) {
      throw new Error('Notes are required when changing status to deceased');
    }

    // Business rule: Critical status should have notes explaining the reason
    if (newStatus === 'critical' && !notes?.trim()) {
      throw new Error('Notes are required when changing status to critical');
    }

    return PatientStatus.create(newStatus, notes);
  }

  /**
   * Get priority level for patient care
   */
  getPriorityLevel(): number {
    switch (this._value) {
      case 'critical':
        return 1; // Highest priority
      case 'active':
        return 2;
      case 'inactive':
        return 3;
      case 'discharged':
        return 4;
      case 'deceased':
        return 5; // Lowest priority (administrative only)
      default:
        return 3;
    }
  }

  /**
   * Get display name for status
   */
  getDisplayName(): string {
    switch (this._value) {
      case 'active':
        return 'Active';
      case 'inactive':
        return 'Inactive';
      case 'critical':
        return 'Critical';
      case 'discharged':
        return 'Discharged';
      case 'deceased':
        return 'Deceased';
      default:
        return 'Unknown';
    }
  }

  /**
   * Get CSS class for status display
   */
  getCssClass(): string {
    switch (this._value) {
      case 'active':
        return 'status-active';
      case 'inactive':
        return 'status-inactive';
      case 'critical':
        return 'status-critical';
      case 'discharged':
        return 'status-discharged';
      case 'deceased':
        return 'status-deceased';
      default:
        return 'status-unknown';
    }
  }

  equals(other: PatientStatus): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this.getDisplayName();
  }

  toPlainObject(): {
    value: PatientStatusValue;
    notes?: string;
    changedAt: Date;
  } {
    return {
      value: this._value,
      notes: this._notes,
      changedAt: this._changedAt
    };
  }
}
