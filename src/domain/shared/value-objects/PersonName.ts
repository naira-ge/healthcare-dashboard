/**
 * Person Name Value Object
 * Represents a person's name with validation and formatting rules
 */

export interface PersonNameProps {
  firstName: string;
  lastName: string;
  middleName?: string;
  preferredName?: string;
}

export class PersonName {
  private readonly _firstName: string;
  private readonly _lastName: string;
  private readonly _middleName?: string;
  private readonly _preferredName?: string;

  private constructor(props: PersonNameProps) {
    this.validateProps(props);
    this._firstName = this.formatName(props.firstName);
    this._lastName = this.formatName(props.lastName);
    this._middleName = props.middleName
      ? this.formatName(props.middleName)
      : undefined;
    this._preferredName = props.preferredName
      ? this.formatName(props.preferredName)
      : undefined;
  }

  static create(props: PersonNameProps): PersonName {
    return new PersonName(props);
  }

  private validateProps(props: PersonNameProps): void {
    if (!props.firstName?.trim()) {
      throw new Error('First name is required');
    }
    if (!props.lastName?.trim()) {
      throw new Error('Last name is required');
    }
    if (props.firstName.trim().length < 1) {
      throw new Error('First name must be at least 1 character');
    }
    if (props.lastName.trim().length < 1) {
      throw new Error('Last name must be at least 1 character');
    }
    if (props.firstName.trim().length > 50) {
      throw new Error('First name cannot exceed 50 characters');
    }
    if (props.lastName.trim().length > 50) {
      throw new Error('Last name cannot exceed 50 characters');
    }
  }

  private formatName(name: string): string {
    return name
      .trim()
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  get firstName(): string {
    return this._firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  get middleName(): string | undefined {
    return this._middleName;
  }

  get preferredName(): string | undefined {
    return this._preferredName;
  }

  get fullName(): string {
    const parts = [this._firstName];
    if (this._middleName) {
      parts.push(this._middleName);
    }
    parts.push(this._lastName);
    return parts.join(' ');
  }

  get displayName(): string {
    return this._preferredName || this._firstName;
  }

  get lastNameFirst(): string {
    const name = this._preferredName || this._firstName;
    return `${this._lastName}, ${name}`;
  }

  get initials(): string {
    const firstInitial = this._firstName.charAt(0);
    const lastInitial = this._lastName.charAt(0);
    const middleInitial = this._middleName?.charAt(0);

    return middleInitial
      ? `${firstInitial}${middleInitial}${lastInitial}`
      : `${firstInitial}${lastInitial}`;
  }

  equals(other: PersonName): boolean {
    return (
      this._firstName === other._firstName &&
      this._lastName === other._lastName &&
      this._middleName === other._middleName &&
      this._preferredName === other._preferredName
    );
  }

  toString(): string {
    return this.fullName;
  }

  toPlainObject(): PersonNameProps {
    return {
      firstName: this._firstName,
      lastName: this._lastName,
      middleName: this._middleName,
      preferredName: this._preferredName
    };
  }
}
