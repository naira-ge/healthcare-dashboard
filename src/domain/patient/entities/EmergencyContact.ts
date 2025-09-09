/**
 * Emergency Contact Entity
 * Represents an emergency contact person with validation and business rules
 */

import { PersonName } from '../../shared/value-objects/PersonName';
import { Email, PhoneNumber } from '../../shared/value-objects/ContactInfo';

export type RelationshipType =
  | 'spouse'
  | 'parent'
  | 'child'
  | 'sibling'
  | 'grandparent'
  | 'grandchild'
  | 'friend'
  | 'guardian'
  | 'other';

export interface EmergencyContactProps {
  name: PersonName;
  relationship: RelationshipType;
  phone: PhoneNumber;
  email?: Email;
  isPrimary: boolean;
  canMakeMedicalDecisions: boolean;
  notes?: string;
}

export class EmergencyContact {
  private readonly _name: PersonName;
  private readonly _relationship: RelationshipType;
  private readonly _phone: PhoneNumber;
  private readonly _email?: Email;
  private readonly _isPrimary: boolean;
  private readonly _canMakeMedicalDecisions: boolean;
  private readonly _notes?: string;

  private constructor(props: EmergencyContactProps) {
    this.validateProps(props);
    this._name = props.name;
    this._relationship = props.relationship;
    this._phone = props.phone;
    this._email = props.email;
    this._isPrimary = props.isPrimary;
    this._canMakeMedicalDecisions = props.canMakeMedicalDecisions;
    this._notes = props.notes?.trim();
  }

  static create(props: EmergencyContactProps): EmergencyContact {
    return new EmergencyContact(props);
  }

  private validateProps(props: EmergencyContactProps): void {
    const validRelationships: RelationshipType[] = [
      'spouse',
      'parent',
      'child',
      'sibling',
      'grandparent',
      'grandchild',
      'friend',
      'guardian',
      'other'
    ];

    if (!validRelationships.includes(props.relationship)) {
      throw new Error(`Invalid relationship type: ${props.relationship}`);
    }

    // Business rule: Only certain relationships can make medical decisions
    if (
      props.canMakeMedicalDecisions &&
      !this.canRelationshipMakeMedicalDecisions(props.relationship)
    ) {
      throw new Error(
        `${props.relationship} relationship cannot make medical decisions without legal documentation`
      );
    }

    // Business rule: Guardian relationship requires additional validation
    if (props.relationship === 'guardian' && !props.notes?.includes('legal')) {
      throw new Error(
        'Guardian relationship requires legal documentation notes'
      );
    }
  }

  private canRelationshipMakeMedicalDecisions(
    relationship: RelationshipType
  ): boolean {
    // Legal relationships that typically can make medical decisions
    const authorizedRelationships: RelationshipType[] = [
      'spouse',
      'parent',
      'guardian'
    ];
    return authorizedRelationships.includes(relationship);
  }

  get name(): PersonName {
    return this._name;
  }

  get relationship(): RelationshipType {
    return this._relationship;
  }

  get phone(): PhoneNumber {
    return this._phone;
  }

  get email(): Email | undefined {
    return this._email;
  }

  get isPrimary(): boolean {
    return this._isPrimary;
  }

  get canMakeMedicalDecisions(): boolean {
    return this._canMakeMedicalDecisions;
  }

  get notes(): string | undefined {
    return this._notes;
  }

  /**
   * Check if this contact can be reached during business hours
   */
  isAvailableDuringBusinessHours(): boolean {
    // This would typically involve checking the contact's availability schedule
    // For now, we assume all contacts are available unless specified otherwise
    return (
      !this._notes?.toLowerCase().includes('evenings only') &&
      !this._notes?.toLowerCase().includes('weekends only')
    );
  }

  /**
   * Check if this contact has legal authority for medical decisions
   */
  hasLegalMedicalAuthority(): boolean {
    return (
      this._canMakeMedicalDecisions &&
      this.canRelationshipMakeMedicalDecisions(this._relationship)
    );
  }

  /**
   * Get priority score for contact ordering (lower = higher priority)
   */
  getPriorityScore(): number {
    let score = 0;

    // Primary contact gets highest priority
    if (this._isPrimary) score -= 10;

    // Medical decision makers get higher priority
    if (this._canMakeMedicalDecisions) score -= 5;

    // Relationship priority
    switch (this._relationship) {
      case 'spouse':
        score -= 3;
        break;
      case 'parent':
      case 'guardian':
        score -= 2;
        break;
      case 'child':
      case 'sibling':
        score -= 1;
        break;
      default:
        score += 1;
    }

    return score;
  }

  /**
   * Get display name for the relationship
   */
  getRelationshipDisplayName(): string {
    switch (this._relationship) {
      case 'spouse':
        return 'Spouse';
      case 'parent':
        return 'Parent';
      case 'child':
        return 'Child';
      case 'sibling':
        return 'Sibling';
      case 'grandparent':
        return 'Grandparent';
      case 'grandchild':
        return 'Grandchild';
      case 'friend':
        return 'Friend';
      case 'guardian':
        return 'Legal Guardian';
      case 'other':
        return 'Other';
      default:
        return 'Unknown';
    }
  }

  /**
   * Get full contact information for display
   */
  getContactSummary(): string {
    const relationship = this.getRelationshipDisplayName();
    const primary = this._isPrimary ? ' (Primary)' : '';
    const medical = this._canMakeMedicalDecisions ? ' [Medical Decisions]' : '';

    return `${this._name.fullName} - ${relationship}${primary}${medical}`;
  }

  /**
   * Create a new emergency contact with updated information
   */
  updateContactInfo(phone: PhoneNumber, email?: Email): EmergencyContact {
    return EmergencyContact.create({
      name: this._name,
      relationship: this._relationship,
      phone,
      email,
      isPrimary: this._isPrimary,
      canMakeMedicalDecisions: this._canMakeMedicalDecisions,
      notes: this._notes
    });
  }

  equals(other: EmergencyContact): boolean {
    return (
      this._name.equals(other._name) &&
      this._relationship === other._relationship &&
      this._phone.equals(other._phone)
    );
  }

  toString(): string {
    return this.getContactSummary();
  }

  toPlainObject(): EmergencyContactProps {
    return {
      name: this._name,
      relationship: this._relationship,
      phone: this._phone,
      email: this._email,
      isPrimary: this._isPrimary,
      canMakeMedicalDecisions: this._canMakeMedicalDecisions,
      notes: this._notes
    };
  }
}
