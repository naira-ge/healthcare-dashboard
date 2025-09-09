/**
 * Blood Type Value Object
 * Represents medical blood type with validation and compatibility logic
 */

export type BloodTypeValue =
  | 'A+'
  | 'A-'
  | 'B+'
  | 'B-'
  | 'AB+'
  | 'AB-'
  | 'O+'
  | 'O-';

export class BloodType {
  private readonly _value: BloodTypeValue;

  private constructor(value: BloodTypeValue) {
    this._value = value;
  }

  static create(value: string): BloodType {
    if (!BloodType.isValid(value)) {
      throw new Error(
        `Invalid blood type: ${value}. Must be one of: A+, A-, B+, B-, AB+, AB-, O+, O-`
      );
    }
    return new BloodType(value as BloodTypeValue);
  }

  static isValid(value: string): value is BloodTypeValue {
    const validTypes: BloodTypeValue[] = [
      'A+',
      'A-',
      'B+',
      'B-',
      'AB+',
      'AB-',
      'O+',
      'O-'
    ];
    return validTypes.includes(value as BloodTypeValue);
  }

  get value(): BloodTypeValue {
    return this._value;
  }

  get abo(): 'A' | 'B' | 'AB' | 'O' {
    return this._value.slice(0, -1) as 'A' | 'B' | 'AB' | 'O';
  }

  get rhFactor(): '+' | '-' {
    return this._value.slice(-1) as '+' | '-';
  }

  get isRhPositive(): boolean {
    return this.rhFactor === '+';
  }

  get isRhNegative(): boolean {
    return this.rhFactor === '-';
  }

  /**
   * Check if this blood type can donate to another blood type
   */
  canDonateTo(recipient: BloodType): boolean {
    const donorAbo = this.abo;
    const donorRh = this.rhFactor;
    const recipientAbo = recipient.abo;
    const recipientRh = recipient.rhFactor;

    // Universal donor O- can donate to everyone
    if (donorAbo === 'O' && donorRh === '-') {
      return true;
    }

    // Universal recipient AB+ can receive from everyone
    if (recipientAbo === 'AB' && recipientRh === '+') {
      return true;
    }

    // ABO compatibility rules
    let aboCompatible = false;
    switch (donorAbo) {
      case 'O':
        aboCompatible = true; // O can donate to anyone
        break;
      case 'A':
        aboCompatible = recipientAbo === 'A' || recipientAbo === 'AB';
        break;
      case 'B':
        aboCompatible = recipientAbo === 'B' || recipientAbo === 'AB';
        break;
      case 'AB':
        aboCompatible = recipientAbo === 'AB';
        break;
    }

    // Rh compatibility: Rh- can donate to both Rh+ and Rh-, but Rh+ can only donate to Rh+
    const rhCompatible = donorRh === '-' || recipientRh === '+';

    return aboCompatible && rhCompatible;
  }

  /**
   * Check if this blood type can receive from another blood type
   */
  canReceiveFrom(donor: BloodType): boolean {
    return donor.canDonateTo(this);
  }

  /**
   * Get all compatible donor blood types
   */
  getCompatibleDonors(): BloodType[] {
    const allTypes: BloodTypeValue[] = [
      'A+',
      'A-',
      'B+',
      'B-',
      'AB+',
      'AB-',
      'O+',
      'O-'
    ];
    return allTypes
      .map((type) => BloodType.create(type))
      .filter((donor) => this.canReceiveFrom(donor));
  }

  /**
   * Get all compatible recipient blood types
   */
  getCompatibleRecipients(): BloodType[] {
    const allTypes: BloodTypeValue[] = [
      'A+',
      'A-',
      'B+',
      'B-',
      'AB+',
      'AB-',
      'O+',
      'O-'
    ];
    return allTypes
      .map((type) => BloodType.create(type))
      .filter((recipient) => this.canDonateTo(recipient));
  }

  equals(other: BloodType): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
