/**
 * Medical Condition Value Object
 * Represents a medical condition with validation and classification
 */

export type ConditionSeverity = 'mild' | 'moderate' | 'severe' | 'critical';
export type ConditionStatus =
  | 'active'
  | 'resolved'
  | 'chronic'
  | 'in_remission';

export interface MedicalConditionProps {
  name: string;
  severity?: ConditionSeverity;
  status?: ConditionStatus;
  diagnosedDate?: Date;
  notes?: string;
}

export class MedicalCondition {
  private readonly _name: string;
  private readonly _severity: ConditionSeverity;
  private readonly _status: ConditionStatus;
  private readonly _diagnosedDate?: Date;
  private readonly _notes?: string;

  private constructor(props: MedicalConditionProps) {
    this.validateProps(props);
    this._name = props.name.trim();
    this._severity = props.severity || 'mild';
    this._status = props.status || 'active';
    this._diagnosedDate = props.diagnosedDate;
    this._notes = props.notes?.trim();
  }

  static create(props: MedicalConditionProps): MedicalCondition {
    return new MedicalCondition(props);
  }

  private validateProps(props: MedicalConditionProps): void {
    if (!props.name?.trim()) {
      throw new Error('Medical condition name is required');
    }
    if (props.name.trim().length < 2) {
      throw new Error('Medical condition name must be at least 2 characters');
    }
    if (props.name.trim().length > 200) {
      throw new Error('Medical condition name cannot exceed 200 characters');
    }
  }

  get name(): string {
    return this._name;
  }

  get severity(): ConditionSeverity {
    return this._severity;
  }

  get status(): ConditionStatus {
    return this._status;
  }

  get diagnosedDate(): Date | undefined {
    return this._diagnosedDate;
  }

  get notes(): string | undefined {
    return this._notes;
  }

  get isActive(): boolean {
    return this._status === 'active';
  }

  get isChronic(): boolean {
    return this._status === 'chronic';
  }

  get isResolved(): boolean {
    return this._status === 'resolved';
  }

  get isCritical(): boolean {
    return this._severity === 'critical';
  }

  get requiresImmediateAttention(): boolean {
    return (
      this._severity === 'critical' ||
      (this._severity === 'severe' && this._status === 'active')
    );
  }

  /**
   * Get condition age in days if diagnosed date is available
   */
  getAgeInDays(): number | null {
    if (!this._diagnosedDate) return null;
    const today = new Date();
    const timeDiff = today.getTime() - this._diagnosedDate.getTime();
    return Math.floor(timeDiff / (1000 * 3600 * 24));
  }

  /**
   * Check if this is a new condition (diagnosed within last 30 days)
   */
  isNew(): boolean {
    const ageInDays = this.getAgeInDays();
    return ageInDays !== null && ageInDays <= 30;
  }

  /**
   * Create a new instance with updated status
   */
  updateStatus(newStatus: ConditionStatus): MedicalCondition {
    return MedicalCondition.create({
      name: this._name,
      severity: this._severity,
      status: newStatus,
      diagnosedDate: this._diagnosedDate,
      notes: this._notes
    });
  }

  /**
   * Create a new instance with updated severity
   */
  updateSeverity(newSeverity: ConditionSeverity): MedicalCondition {
    return MedicalCondition.create({
      name: this._name,
      severity: newSeverity,
      status: this._status,
      diagnosedDate: this._diagnosedDate,
      notes: this._notes
    });
  }

  equals(other: MedicalCondition): boolean {
    return (
      this._name === other._name &&
      this._severity === other._severity &&
      this._status === other._status &&
      this._diagnosedDate?.getTime() === other._diagnosedDate?.getTime() &&
      this._notes === other._notes
    );
  }

  toString(): string {
    let result = this._name;
    if (this._severity !== 'mild') {
      result += ` (${this._severity})`;
    }
    if (this._status !== 'active') {
      result += ` [${this._status}]`;
    }
    return result;
  }

  toPlainObject(): MedicalConditionProps {
    return {
      name: this._name,
      severity: this._severity,
      status: this._status,
      diagnosedDate: this._diagnosedDate,
      notes: this._notes
    };
  }
}
