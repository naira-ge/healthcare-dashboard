/**
 * User Role Value Object
 * Represents user roles with permissions and access control
 */

export type RoleType =
  | 'admin'
  | 'doctor'
  | 'nurse'
  | 'patient'
  | 'receptionist';
export type Permission =
  | 'read_patients'
  | 'write_patients'
  | 'delete_patients'
  | 'read_medical_records'
  | 'write_medical_records'
  | 'prescribe_medications'
  | 'schedule_appointments'
  | 'manage_users'
  | 'view_analytics'
  | 'system_admin';

export interface RoleProps {
  type: RoleType;
  department?: string;
  specialization?: string;
}

export class Role {
  private readonly _type: RoleType;
  private readonly _department?: string;
  private readonly _specialization?: string;
  private readonly _permissions: Set<Permission>;

  private constructor(props: RoleProps) {
    this.validateProps(props);
    this._type = props.type;
    this._department = props.department;
    this._specialization = props.specialization;
    this._permissions = this.getPermissionsForRole(props.type);
  }

  static create(props: RoleProps): Role {
    return new Role(props);
  }

  private validateProps(props: RoleProps): void {
    const validRoles: RoleType[] = [
      'admin',
      'doctor',
      'nurse',
      'patient',
      'receptionist'
    ];
    if (!validRoles.includes(props.type)) {
      throw new Error(`Invalid role type: ${props.type}`);
    }

    // Validate department for medical staff
    if (
      (props.type === 'doctor' || props.type === 'nurse') &&
      !props.department
    ) {
      throw new Error(`Department is required for ${props.type} role`);
    }

    // Validate specialization for doctors
    if (props.type === 'doctor' && !props.specialization) {
      throw new Error('Specialization is required for doctor role');
    }
  }

  private getPermissionsForRole(roleType: RoleType): Set<Permission> {
    const permissions = new Set<Permission>();

    switch (roleType) {
      case 'admin':
        // Full system access
        permissions.add('read_patients');
        permissions.add('write_patients');
        permissions.add('delete_patients');
        permissions.add('read_medical_records');
        permissions.add('schedule_appointments');
        permissions.add('manage_users');
        permissions.add('view_analytics');
        permissions.add('system_admin');
        break;

      case 'doctor':
        // Full medical access
        permissions.add('read_patients');
        permissions.add('write_patients');
        permissions.add('read_medical_records');
        permissions.add('write_medical_records');
        permissions.add('prescribe_medications');
        permissions.add('schedule_appointments');
        permissions.add('view_analytics');
        break;

      case 'nurse':
        // Limited medical access
        permissions.add('read_patients');
        permissions.add('write_patients');
        permissions.add('read_medical_records');
        permissions.add('write_medical_records'); // Limited to assigned patients
        permissions.add('schedule_appointments');
        break;

      case 'receptionist':
        // Administrative access
        permissions.add('read_patients');
        permissions.add('write_patients'); // Basic demographic info only
        permissions.add('schedule_appointments');
        break;

      case 'patient':
        // Self-access only
        permissions.add('read_patients'); // Own record only
        permissions.add('schedule_appointments'); // Own appointments only
        break;
    }

    return permissions;
  }

  get type(): RoleType {
    return this._type;
  }

  get department(): string | undefined {
    return this._department;
  }

  get specialization(): string | undefined {
    return this._specialization;
  }

  get permissions(): Permission[] {
    return Array.from(this._permissions);
  }

  hasPermission(permission: Permission): boolean {
    return this._permissions.has(permission);
  }

  canAccessPatientData(): boolean {
    return this.hasPermission('read_patients');
  }

  canModifyPatientData(): boolean {
    return this.hasPermission('write_patients');
  }

  canAccessMedicalRecords(): boolean {
    return this.hasPermission('read_medical_records');
  }

  canModifyMedicalRecords(): boolean {
    return this.hasPermission('write_medical_records');
  }

  canPrescribeMedications(): boolean {
    return this.hasPermission('prescribe_medications');
  }

  canManageUsers(): boolean {
    return this.hasPermission('manage_users');
  }

  isAdmin(): boolean {
    return this._type === 'admin';
  }

  isDoctor(): boolean {
    return this._type === 'doctor';
  }

  isNurse(): boolean {
    return this._type === 'nurse';
  }

  isPatient(): boolean {
    return this._type === 'patient';
  }

  isMedicalStaff(): boolean {
    return this._type === 'doctor' || this._type === 'nurse';
  }

  isAdministrativeStaff(): boolean {
    return this._type === 'admin' || this._type === 'receptionist';
  }

  getDisplayName(): string {
    let display = this._type.charAt(0).toUpperCase() + this._type.slice(1);

    if (this._specialization) {
      display += ` (${this._specialization})`;
    } else if (this._department) {
      display += ` - ${this._department}`;
    }

    return display;
  }

  equals(other: Role): boolean {
    return (
      this._type === other._type &&
      this._department === other._department &&
      this._specialization === other._specialization
    );
  }

  toString(): string {
    return this.getDisplayName();
  }

  toPlainObject(): RoleProps {
    return {
      type: this._type,
      department: this._department,
      specialization: this._specialization
    };
  }
}
