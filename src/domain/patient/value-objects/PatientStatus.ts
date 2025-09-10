/**
 * Patient Status Value Object
 * Domain-Driven Design implementation for patient status management
 * Encapsulates business rules and validation for patient statuses
 */

export type PatientStatusType =
  | 'active'
  | 'inactive'
  | 'critical'
  | 'pending'
  | 'discharged';

export interface PatientStatusConfig {
  readonly value: PatientStatusType;
  readonly label: string;
  readonly color: 'green' | 'red' | 'yellow' | 'blue' | 'neutral';
  readonly priority: number; // Higher number = higher priority
  readonly description: string;
  readonly allowedTransitions: PatientStatusType[];
}

export class PatientStatus {
  private static readonly STATUS_CONFIGS: Record<
    PatientStatusType,
    PatientStatusConfig
  > = {
    active: {
      value: 'active',
      label: 'Active',
      color: 'green',
      priority: 3,
      description: 'Patient is actively receiving care',
      allowedTransitions: ['inactive', 'critical', 'discharged']
    },
    inactive: {
      value: 'inactive',
      label: 'Inactive',
      color: 'neutral',
      priority: 1,
      description: 'Patient is not currently active in the system',
      allowedTransitions: ['active', 'pending']
    },
    critical: {
      value: 'critical',
      label: 'Critical',
      color: 'red',
      priority: 5,
      description: 'Patient requires immediate medical attention',
      allowedTransitions: ['active', 'discharged']
    },
    pending: {
      value: 'pending',
      label: 'Pending',
      color: 'yellow',
      priority: 2,
      description: 'Patient status is pending review or approval',
      allowedTransitions: ['active', 'inactive']
    },
    discharged: {
      value: 'discharged',
      label: 'Discharged',
      color: 'blue',
      priority: 1,
      description: 'Patient has been discharged from care',
      allowedTransitions: ['active'] // Can only be readmitted
    }
  };

  constructor(private readonly status: PatientStatusType) {
    this.validateStatus(status);
  }

  private validateStatus(status: PatientStatusType): void {
    if (!PatientStatus.STATUS_CONFIGS[status]) {
      throw new Error(`Invalid patient status: ${status}`);
    }
  }

  public getValue(): PatientStatusType {
    return this.status;
  }

  public getConfig(): PatientStatusConfig {
    return PatientStatus.STATUS_CONFIGS[this.status];
  }

  public getLabel(): string {
    return this.getConfig().label;
  }

  public getColor(): PatientStatusConfig['color'] {
    return this.getConfig().color;
  }

  public getPriority(): number {
    return this.getConfig().priority;
  }

  public getDescription(): string {
    return this.getConfig().description;
  }

  public canTransitionTo(newStatus: PatientStatusType): boolean {
    return this.getConfig().allowedTransitions.includes(newStatus);
  }

  public getAllowedTransitions(): PatientStatusType[] {
    return this.getConfig().allowedTransitions;
  }

  public isCritical(): boolean {
    return this.status === 'critical';
  }

  public isActive(): boolean {
    return this.status === 'active';
  }

  public requiresAttention(): boolean {
    return this.status === 'critical' || this.status === 'pending';
  }

  public equals(other: PatientStatus): boolean {
    return this.status === other.status;
  }

  public toString(): string {
    return this.getLabel();
  }

  // Static factory methods
  public static fromString(status: string): PatientStatus {
    const normalizedStatus = status.toLowerCase() as PatientStatusType;
    return new PatientStatus(normalizedStatus);
  }

  public static getAllStatuses(): PatientStatus[] {
    return Object.keys(PatientStatus.STATUS_CONFIGS).map(
      (status) => new PatientStatus(status as PatientStatusType)
    );
  }

  public static getAllStatusConfigs(): PatientStatusConfig[] {
    return Object.values(PatientStatus.STATUS_CONFIGS);
  }

  public static getStatusOptions() {
    return PatientStatus.getAllStatusConfigs().map((config) => ({
      value: config.value,
      label: config.label,
      color: config.color === 'neutral' ? 'default' : config.color
    }));
  }

  public static getCriticalStatuses(): PatientStatus[] {
    return PatientStatus.getAllStatuses().filter((status) =>
      status.isCritical()
    );
  }

  public static getActiveStatuses(): PatientStatus[] {
    return PatientStatus.getAllStatuses().filter((status) => status.isActive());
  }

  public static sortByPriority(statuses: PatientStatus[]): PatientStatus[] {
    return statuses.sort((a, b) => b.getPriority() - a.getPriority());
  }
}
