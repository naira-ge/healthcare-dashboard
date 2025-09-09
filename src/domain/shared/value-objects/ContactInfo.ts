/**
 * Contact Information Value Objects
 * Represents validated contact information with domain rules
 */

/**
 * Email address value object with validation
 */
export class Email {
  private readonly _value: string;

  private constructor(value: string) {
    if (!Email.isValid(value)) {
      throw new Error('Invalid email format');
    }
    this._value = value.toLowerCase().trim();
  }

  static create(value: string): Email {
    return new Email(value);
  }

  static isValid(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}

/**
 * Phone number value object with validation and formatting
 */
export class PhoneNumber {
  private readonly _value: string;
  private readonly _formatted: string;

  private constructor(value: string) {
    const cleaned = PhoneNumber.clean(value);
    if (!PhoneNumber.isValid(cleaned)) {
      throw new Error('Invalid phone number format');
    }
    this._value = cleaned;
    this._formatted = PhoneNumber.format(cleaned);
  }

  static create(value: string): PhoneNumber {
    return new PhoneNumber(value);
  }

  private static clean(phone: string): string {
    return phone.replace(/\D/g, '');
  }

  private static isValid(phone: string): boolean {
    // US phone number: 10 digits
    return /^\d{10}$/.test(phone);
  }

  private static format(phone: string): string {
    return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  }

  get value(): string {
    return this._value;
  }

  get formatted(): string {
    return this._formatted;
  }

  equals(other: PhoneNumber): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._formatted;
  }
}

/**
 * Address value object with validation
 */
export interface AddressProps {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export class Address {
  private readonly _street: string;
  private readonly _city: string;
  private readonly _state: string;
  private readonly _zipCode: string;
  private readonly _country: string;

  private constructor(props: AddressProps) {
    this.validateProps(props);
    this._street = props.street.trim();
    this._city = props.city.trim();
    this._state = props.state.trim().toUpperCase();
    this._zipCode = props.zipCode.trim();
    this._country = props.country.trim();
  }

  static create(props: AddressProps): Address {
    return new Address(props);
  }

  private validateProps(props: AddressProps): void {
    if (!props.street?.trim()) throw new Error('Street address is required');
    if (!props.city?.trim()) throw new Error('City is required');
    if (!props.state?.trim()) throw new Error('State is required');
    if (!props.zipCode?.trim()) throw new Error('ZIP code is required');
    if (!props.country?.trim()) throw new Error('Country is required');

    // Validate US ZIP code format
    if (
      props.country.toLowerCase() === 'usa' ||
      props.country.toLowerCase() === 'us'
    ) {
      const zipRegex = /^\d{5}(-\d{4})?$/;
      if (!zipRegex.test(props.zipCode.trim())) {
        throw new Error('Invalid US ZIP code format');
      }
    }
  }

  get street(): string {
    return this._street;
  }

  get city(): string {
    return this._city;
  }

  get state(): string {
    return this._state;
  }

  get zipCode(): string {
    return this._zipCode;
  }

  get country(): string {
    return this._country;
  }

  get fullAddress(): string {
    return `${this._street}, ${this._city}, ${this._state} ${this._zipCode}, ${this._country}`;
  }

  equals(other: Address): boolean {
    return (
      this._street === other._street &&
      this._city === other._city &&
      this._state === other._state &&
      this._zipCode === other._zipCode &&
      this._country === other._country
    );
  }

  toString(): string {
    return this.fullAddress;
  }

  toPlainObject(): AddressProps {
    return {
      street: this._street,
      city: this._city,
      state: this._state,
      zipCode: this._zipCode,
      country: this._country
    };
  }
}
