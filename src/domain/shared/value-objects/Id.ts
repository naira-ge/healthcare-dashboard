/**
 * Base Value Object for Domain IDs
 * Ensures type safety and validation for all domain identifiers
 */

export abstract class Id {
  protected readonly _value: string;

  protected constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error(`${this.constructor.name} cannot be empty`);
    }
    this._value = value.trim();
  }

  get value(): string {
    return this._value;
  }

  equals(other: Id): boolean {
    return (
      this._value === other._value && this.constructor === other.constructor
    );
  }

  toString(): string {
    return this._value;
  }
}

/**
 * Patient identifier value object
 */
export class PatientId extends Id {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): PatientId {
    return new PatientId(value);
  }

  static generate(): PatientId {
    return new PatientId(
      `patient_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    );
  }
}

/**
 * User identifier value object
 */
export class UserId extends Id {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): UserId {
    return new UserId(value);
  }

  static generate(): UserId {
    return new UserId(
      `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    );
  }
}

/**
 * Medical Record identifier value object
 */
export class MedicalRecordId extends Id {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): MedicalRecordId {
    return new MedicalRecordId(value);
  }

  static generate(): MedicalRecordId {
    return new MedicalRecordId(
      `med_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    );
  }
}

/**
 * Appointment identifier value object
 */
export class AppointmentId extends Id {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): AppointmentId {
    return new AppointmentId(value);
  }

  static generate(): AppointmentId {
    return new AppointmentId(
      `apt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    );
  }
}
