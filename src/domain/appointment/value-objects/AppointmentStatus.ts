/**
 * Appointment Status Value Object
 * Domain-Driven Design implementation for appointment status management
 * Encapsulates business rules and validation for appointment statuses
 */

export type AppointmentStatusType =
  | 'scheduled'
  | 'confirmed'
  | 'in-progress'
  | 'completed'
  | 'cancelled'
  | 'no-show';

export interface AppointmentStatusConfig {
  readonly value: AppointmentStatusType;
  readonly label: string;
  readonly color: 'blue' | 'green' | 'orange' | 'emerald' | 'red' | 'neutral';
  readonly priority: number;
  readonly description: string;
  readonly allowedTransitions: AppointmentStatusType[];
  readonly isFinal: boolean; // Cannot be changed once set
}

export class AppointmentStatus {
  private static readonly STATUS_CONFIGS: Record<
    AppointmentStatusType,
    AppointmentStatusConfig
  > = {
    scheduled: {
      value: 'scheduled',
      label: 'Scheduled',
      color: 'blue',
      priority: 2,
      description: 'Appointment has been scheduled',
      allowedTransitions: ['confirmed', 'cancelled', 'no-show'],
      isFinal: false
    },
    confirmed: {
      value: 'confirmed',
      label: 'Confirmed',
      color: 'green',
      priority: 3,
      description: 'Appointment has been confirmed by patient',
      allowedTransitions: ['in-progress', 'cancelled', 'no-show'],
      isFinal: false
    },
    'in-progress': {
      value: 'in-progress',
      label: 'In Progress',
      color: 'orange',
      priority: 4,
      description: 'Appointment is currently in progress',
      allowedTransitions: ['completed', 'cancelled'],
      isFinal: false
    },
    completed: {
      value: 'completed',
      label: 'Completed',
      color: 'emerald',
      priority: 5,
      description: 'Appointment has been completed successfully',
      allowedTransitions: [],
      isFinal: true
    },
    cancelled: {
      value: 'cancelled',
      label: 'Cancelled',
      color: 'red',
      priority: 1,
      description: 'Appointment has been cancelled',
      allowedTransitions: ['scheduled'], // Can be rescheduled
      isFinal: false
    },
    'no-show': {
      value: 'no-show',
      label: 'No Show',
      color: 'neutral',
      priority: 1,
      description: 'Patient did not show up for appointment',
      allowedTransitions: ['scheduled'], // Can be rescheduled
      isFinal: false
    }
  };

  constructor(private readonly status: AppointmentStatusType) {
    this.validateStatus(status);
  }

  private validateStatus(status: AppointmentStatusType): void {
    if (!AppointmentStatus.STATUS_CONFIGS[status]) {
      throw new Error(`Invalid appointment status: ${status}`);
    }
  }

  public getValue(): AppointmentStatusType {
    return this.status;
  }

  public getConfig(): AppointmentStatusConfig {
    return AppointmentStatus.STATUS_CONFIGS[this.status];
  }

  public getLabel(): string {
    return this.getConfig().label;
  }

  public getColor(): AppointmentStatusConfig['color'] {
    return this.getConfig().color;
  }

  public getPriority(): number {
    return this.getConfig().priority;
  }

  public getDescription(): string {
    return this.getConfig().description;
  }

  public canTransitionTo(newStatus: AppointmentStatusType): boolean {
    return this.getConfig().allowedTransitions.includes(newStatus);
  }

  public getAllowedTransitions(): AppointmentStatusType[] {
    return this.getConfig().allowedTransitions;
  }

  public isFinal(): boolean {
    return this.getConfig().isFinal;
  }

  public isActive(): boolean {
    return (
      this.status === 'scheduled' ||
      this.status === 'confirmed' ||
      this.status === 'in-progress'
    );
  }

  public isCompleted(): boolean {
    return this.status === 'completed';
  }

  public isCancelled(): boolean {
    return this.status === 'cancelled' || this.status === 'no-show';
  }

  public requiresAction(): boolean {
    return this.status === 'scheduled' || this.status === 'in-progress';
  }

  public equals(other: AppointmentStatus): boolean {
    return this.status === other.status;
  }

  public toString(): string {
    return this.getLabel();
  }

  // Static factory methods
  public static fromString(status: string): AppointmentStatus {
    const normalizedStatus = status
      .toLowerCase()
      .replace(/\s+/g, '-') as AppointmentStatusType;
    return new AppointmentStatus(normalizedStatus);
  }

  public static getAllStatuses(): AppointmentStatus[] {
    return Object.keys(AppointmentStatus.STATUS_CONFIGS).map(
      (status) => new AppointmentStatus(status as AppointmentStatusType)
    );
  }

  public static getAllStatusConfigs(): AppointmentStatusConfig[] {
    return Object.values(AppointmentStatus.STATUS_CONFIGS);
  }

  public static getStatusOptions() {
    return AppointmentStatus.getAllStatusConfigs().map((config) => ({
      value: config.value,
      label: config.label,
      color: config.color === 'neutral' ? 'default' : config.color
    }));
  }

  public static getActiveStatuses(): AppointmentStatus[] {
    return AppointmentStatus.getAllStatuses().filter((status) =>
      status.isActive()
    );
  }

  public static getCompletedStatuses(): AppointmentStatus[] {
    return AppointmentStatus.getAllStatuses().filter((status) =>
      status.isCompleted()
    );
  }

  public static getCancelledStatuses(): AppointmentStatus[] {
    return AppointmentStatus.getAllStatuses().filter((status) =>
      status.isCancelled()
    );
  }

  public static sortByPriority(
    statuses: AppointmentStatus[]
  ): AppointmentStatus[] {
    return statuses.sort((a, b) => b.getPriority() - a.getPriority());
  }
}
