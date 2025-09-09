import { Patient, PatientSummary, PaginatedResponse } from '@/types/patient';
import { generateId, calculateAge } from '@/lib/utils';

// Sample data arrays for realistic generation
const firstNames = [
  'Emily',
  'Michael',
  'Sarah',
  'David',
  'Jessica',
  'Christopher',
  'Ashley',
  'Matthew',
  'Amanda',
  'Joshua',
  'Stephanie',
  'Andrew',
  'Jennifer',
  'Daniel',
  'Nicole',
  'Ryan',
  'Michelle',
  'Tyler',
  'Elizabeth',
  'Brandon',
  'Megan',
  'Justin',
  'Lauren',
  'William',
  'Samantha',
  'Jonathan',
  'Brittany',
  'Nicholas',
  'Rebecca',
  'Anthony',
  'Katherine',
  'Kevin',
  'Amy',
  'Steven',
  'Rachel',
  'Benjamin',
  'Emma',
  'Jacob',
  'Olivia',
  'Alexander',
  'Sophia',
  'Patrick',
  'Isabella',
  'Robert',
  'Ava',
  'James',
  'Mia',
  'John',
  'Charlotte',
  'Mark',
  'Abigail',
  'Paul',
  'Madison',
  'Jason',
  'Harper',
  'Noah',
  'Evelyn',
  'Lucas',
  'Ella',
  'Mason',
  'Grace',
  'Logan',
  'Chloe',
  'Ethan',
  'Victoria',
  'Owen',
  'Riley',
];

const lastNames = [
  'Smith',
  'Johnson',
  'Williams',
  'Brown',
  'Jones',
  'Garcia',
  'Miller',
  'Davis',
  'Rodriguez',
  'Martinez',
  'Hernandez',
  'Lopez',
  'Gonzalez',
  'Wilson',
  'Anderson',
  'Thomas',
  'Taylor',
  'Moore',
  'Jackson',
  'Martin',
  'Lee',
  'Perez',
  'Thompson',
  'White',
  'Harris',
  'Sanchez',
  'Clark',
  'Ramirez',
  'Lewis',
  'Robinson',
  'Walker',
  'Young',
  'Allen',
  'King',
  'Wright',
  'Scott',
  'Torres',
  'Nguyen',
  'Hill',
  'Flores',
  'Green',
  'Adams',
  'Nelson',
  'Baker',
  'Hall',
  'Rivera',
  'Campbell',
  'Mitchell',
  'Carter',
  'Roberts',
  'Gomez',
  'Phillips',
  'Evans',
  'Turner',
  'Diaz',
  'Parker',
  'Cruz',
  'Edwards',
  'Collins',
  'Reyes',
  'Stewart',
  'Morris',
  'Morales',
  'Murphy',
];

const cities = [
  'New York',
  'Los Angeles',
  'Chicago',
  'Houston',
  'Phoenix',
  'Philadelphia',
  'San Antonio',
  'San Diego',
  'Dallas',
  'San Jose',
  'Austin',
  'Jacksonville',
  'Fort Worth',
  'Columbus',
  'Charlotte',
  'San Francisco',
  'Indianapolis',
  'Seattle',
  'Denver',
  'Washington',
  'Boston',
  'El Paso',
  'Nashville',
  'Detroit',
  'Oklahoma City',
  'Portland',
  'Las Vegas',
  'Memphis',
  'Louisville',
  'Baltimore',
  'Milwaukee',
  'Albuquerque',
  'Tucson',
  'Fresno',
  'Sacramento',
  'Kansas City',
  'Mesa',
  'Virginia Beach',
  'Atlanta',
  'Colorado Springs',
];

const states = [
  'AL',
  'AK',
  'AZ',
  'AR',
  'CA',
  'CO',
  'CT',
  'DE',
  'FL',
  'GA',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
];

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
const statuses = ['active', 'inactive', 'critical'] as const;

const allergies = [
  'Penicillin',
  'Shellfish',
  'Nuts',
  'Latex',
  'Aspirin',
  'Sulfa drugs',
  'Iodine',
  'Eggs',
  'Milk',
  'Soy',
  'Wheat',
  'Pollen',
  'Pet dander',
  'Dust mites',
  'Mold',
  'Bee stings',
  'Chocolate',
  'Strawberries',
];

const conditions = [
  'Hypertension',
  'Diabetes Type 2',
  'Asthma',
  'Arthritis',
  'Depression',
  'Anxiety',
  'High Cholesterol',
  'Migraine',
  'GERD',
  'Osteoporosis',
  'Hypothyroidism',
  'Fibromyalgia',
  'Sleep Apnea',
  'Chronic Pain',
  'Heart Disease',
  'COPD',
  'Kidney Disease',
  'Liver Disease',
];

const medications = [
  'Lisinopril',
  'Metformin',
  'Atorvastatin',
  'Omeprazole',
  'Albuterol',
  'Sertraline',
  'Ibuprofen',
  'Acetaminophen',
  'Levothyroxine',
  'Prednisone',
  'Gabapentin',
  'Furosemide',
  'Warfarin',
  'Insulin',
  'Metoprolol',
  'Amlodipine',
  'Hydrochlorothiazide',
  'Simvastatin',
  'Losartan',
  'Tramadol',
];

const insuranceProviders = [
  'Blue Cross Blue Shield',
  'UnitedHealthcare',
  'Aetna',
  'Cigna',
  'Humana',
  'Kaiser Permanente',
  'Anthem',
  'Health Net',
  'Molina Healthcare',
  'Centene',
  'WellCare',
  'Independence Blue Cross',
  'Highmark',
  'UPMC Health Plan',
];

const relationships = [
  'Spouse',
  'Parent',
  'Child',
  'Sibling',
  'Friend',
  'Partner',
  'Grandparent',
  'Aunt',
  'Uncle',
  'Cousin',
  'Neighbor',
  'Coworker',
];

// Helper functions
function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function randomDate(start: Date, end: Date): string {
  const date = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  return date.toISOString().split('T')[0];
}

function generatePhoneNumber(): string {
  const areaCode = Math.floor(Math.random() * 900) + 100;
  const exchange = Math.floor(Math.random() * 900) + 100;
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `${areaCode}-${exchange}-${number}`;
}

function generateEmail(firstName: string, lastName: string): string {
  const providers = [
    'gmail.com',
    'yahoo.com',
    'outlook.com',
    'icloud.com',
    'aol.com',
  ];
  const provider = randomItem(providers);
  const variations = [
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
    `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
    `${firstName.toLowerCase()}${Math.floor(Math.random() * 100)}`,
    `${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
  ];
  return `${randomItem(variations)}@${provider}`;
}

function generateZipCode(): string {
  return Math.floor(Math.random() * 90000 + 10000).toString();
}

// Generate a single patient
function generatePatient(): Patient {
  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);
  const dateOfBirth = randomDate(new Date(1940, 0, 1), new Date(2010, 11, 31));
  const createdAt = randomDate(new Date(2020, 0, 1), new Date());
  const city = randomItem(cities);
  const state = randomItem(states);

  // Generate realistic medications
  const patientMedications = randomItems(
    medications,
    Math.floor(Math.random() * 4)
  ).map(med => ({
    id: generateId(),
    name: med,
    dosage: `${Math.floor(Math.random() * 500 + 50)}mg`,
    frequency: randomItem([
      'Once daily',
      'Twice daily',
      'Three times daily',
      'As needed',
    ]),
    prescribedBy: `Dr. ${randomItem(lastNames)}`,
    startDate: randomDate(new Date(2020, 0, 1), new Date()),
    endDate:
      Math.random() > 0.7
        ? randomDate(new Date(), new Date(2025, 11, 31))
        : undefined,
    isActive: Math.random() > 0.2,
  }));

  // Generate documents
  const documents = [];
  const documentTypes = [
    'medical_record',
    'insurance_card',
    'photo_id',
    'test_result',
  ] as const;
  for (let i = 0; i < Math.floor(Math.random() * 5) + 1; i++) {
    documents.push({
      id: generateId(),
      type: randomItem(documentTypes),
      name: `Document_${i + 1}.pdf`,
      uploadDate: randomDate(new Date(2020, 0, 1), new Date()),
      fileSize: Math.floor(Math.random() * 5000000) + 100000, // 100KB to 5MB
      mimeType: 'application/pdf',
      url: `/documents/${generateId()}.pdf`,
    });
  }

  return {
    id: generateId(),
    firstName,
    lastName,
    dateOfBirth,
    email: generateEmail(firstName, lastName),
    phone: generatePhoneNumber(),
    address: {
      street: `${Math.floor(Math.random() * 9999) + 1} ${randomItem(['Main', 'Oak', 'Pine', 'Maple', 'Cedar', 'Elm', 'Park', 'Washington'])} ${randomItem(['St', 'Ave', 'Rd', 'Blvd', 'Dr', 'Ln'])}`,
      city,
      state,
      zipCode: generateZipCode(),
      country: 'United States',
    },
    emergencyContact: {
      name: `${randomItem(firstNames)} ${randomItem(lastNames)}`,
      relationship: randomItem(relationships),
      phone: generatePhoneNumber(),
      email:
        Math.random() > 0.3
          ? generateEmail(randomItem(firstNames), randomItem(lastNames))
          : undefined,
    },
    medicalInfo: {
      allergies: randomItems(allergies, Math.floor(Math.random() * 3)),
      currentMedications: patientMedications,
      conditions: randomItems(conditions, Math.floor(Math.random() * 3)),
      bloodType: randomItem(bloodTypes),
      lastVisit: randomDate(new Date(2023, 0, 1), new Date()),
      status: randomItem(statuses),
    },
    insurance: {
      provider: randomItem(insuranceProviders),
      policyNumber: `POL${Math.floor(Math.random() * 1000000)
        .toString()
        .padStart(8, '0')}`,
      groupNumber:
        Math.random() > 0.3
          ? `GRP${Math.floor(Math.random() * 10000)}`
          : undefined,
      effectiveDate: randomDate(new Date(2020, 0, 1), new Date()),
      expirationDate:
        Math.random() > 0.2
          ? randomDate(new Date(), new Date(2025, 11, 31))
          : undefined,
      copay: Math.floor(Math.random() * 50) + 10,
      deductible: Math.floor(Math.random() * 5000) + 500,
    },
    documents,
    createdAt,
    updatedAt: randomDate(new Date(createdAt), new Date()),
  };
}

// Generate the full patient dataset
let patientsCache: Patient[] | null = null;

export function generateMockPatients(count: number = 1200): Patient[] {
  if (patientsCache && patientsCache.length >= count) {
    return patientsCache.slice(0, count);
  }

  const patients: Patient[] = [];
  for (let i = 0; i < count; i++) {
    patients.push(generatePatient());
  }

  // Sort by creation date (most recent first)
  patients.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  patientsCache = patients;
  return patients;
}

// Convert Patient to PatientSummary
export function toPatientSummary(patient: Patient): PatientSummary {
  return {
    id: patient.id,
    firstName: patient.firstName,
    lastName: patient.lastName,
    email: patient.email,
    phone: patient.phone,
    age: calculateAge(patient.dateOfBirth),
    lastVisit: patient.medicalInfo?.lastVisit || patient.updatedAt,
    status: patient.medicalInfo?.status || 'inactive',
    bloodType: patient.medicalInfo?.bloodType || 'O+',
  };
}

// Mock API functions
export class MockPatientService {
  private patients = generateMockPatients();

  async getPatients(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<PaginatedResponse<PatientSummary>> {
    const {
      page = 1,
      limit = 20,
      search = '',
      status = 'all',
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = params;

    let filtered = [...this.patients];

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        patient =>
          patient.firstName.toLowerCase().includes(searchLower) ||
          patient.lastName.toLowerCase().includes(searchLower) ||
          patient.email.toLowerCase().includes(searchLower) ||
          patient.phone.includes(search)
      );
    }

    // Apply status filter
    if (status && status !== 'all') {
      filtered = filtered.filter(
        patient => patient.medicalInfo.status === status
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: unknown;
      let bValue: unknown;

      switch (sortBy) {
        case 'firstName':
          aValue = a.firstName;
          bValue = b.firstName;
          break;
        case 'lastName':
          aValue = a.lastName;
          bValue = b.lastName;
          break;
        case 'email':
          aValue = a.email;
          bValue = b.email;
          break;
        case 'status':
          aValue = a.medicalInfo?.status || 'inactive';
          bValue = b.medicalInfo?.status || 'inactive';
          break;
        case 'lastVisit':
          aValue = new Date(a.medicalInfo?.lastVisit || a.updatedAt);
          bValue = new Date(b.medicalInfo?.lastVisit || b.updatedAt);
          break;
        case 'age':
          aValue = calculateAge(a.dateOfBirth);
          bValue = calculateAge(b.dateOfBirth);
          break;
        default:
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    // Apply pagination
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedPatients = filtered.slice(offset, offset + limit);

    // Convert to summaries
    const data = paginatedPatients.map(toPatientSummary);

    // Simulate network delay
    await new Promise(resolve =>
      setTimeout(resolve, Math.random() * 300 + 100)
    );

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  async getPatientById(id: string): Promise<Patient | null> {
    await new Promise(resolve => setTimeout(resolve, Math.random() * 200 + 50));
    return this.patients.find(patient => patient.id === id) || null;
  }

  async createPatient(
    patientData: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<Patient> {
    await new Promise(resolve =>
      setTimeout(resolve, Math.random() * 500 + 200)
    );

    const newPatient: Patient = {
      ...patientData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.patients.unshift(newPatient);
    return newPatient;
  }

  async updatePatient(
    id: string,
    updates: Partial<Patient>
  ): Promise<Patient | null> {
    await new Promise(resolve =>
      setTimeout(resolve, Math.random() * 500 + 200)
    );

    const index = this.patients.findIndex(patient => patient.id === id);
    if (index === -1) return null;

    const updatedPatient = {
      ...this.patients[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.patients[index] = updatedPatient;
    return updatedPatient;
  }

  async deletePatient(id: string): Promise<boolean> {
    await new Promise(resolve =>
      setTimeout(resolve, Math.random() * 300 + 100)
    );

    const index = this.patients.findIndex(patient => patient.id === id);
    if (index === -1) return false;

    this.patients.splice(index, 1);
    return true;
  }
}

// Singleton instance
export const mockPatientService = new MockPatientService();

// Export for direct access if needed
export { patientsCache as mockPatientsData };
