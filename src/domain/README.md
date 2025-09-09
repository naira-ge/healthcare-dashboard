# Healthcare Dashboard Domain Layer

## Domain-Driven Design Architecture

This domain layer implements DDD principles to model the healthcare dashboard business logic with clear boundaries, value objects, aggregates, and domain services.

## 🏗️ Domain Structure

```
domain/
├── shared/                    # Shared kernel
│   ├── value-objects/        # Common value objects
│   ├── types/               # Shared types
│   └── exceptions/          # Domain exceptions
├── patient/                  # Patient Bounded Context
│   ├── entities/            # Patient aggregate and entities
│   ├── value-objects/       # Patient-specific value objects
│   ├── repositories/        # Repository interfaces
│   ├── services/           # Domain services
│   └── events/             # Domain events
├── medical/                 # Medical Records Bounded Context
│   ├── entities/           # Medical record entities
│   ├── value-objects/      # Medical value objects
│   ├── repositories/       # Medical repository interfaces
│   └── services/          # Medical domain services
├── scheduling/             # Appointment Scheduling Bounded Context
│   ├── entities/          # Appointment entities
│   ├── value-objects/     # Scheduling value objects
│   └── services/         # Scheduling services
└── user/                  # User Management Bounded Context
    ├── entities/         # User, Doctor, Nurse, Admin entities
    ├── value-objects/    # User-related value objects
    └── services/        # User domain services
```

## 🎯 Bounded Contexts

### 1. Patient Management Context

- **Aggregate Root**: Patient
- **Entities**: Patient, EmergencyContact
- **Value Objects**: PatientId, PersonName, ContactInfo, Address
- **Responsibilities**: Patient lifecycle, contact management, demographic data

### 2. Medical Records Context

- **Aggregate Root**: MedicalRecord
- **Entities**: MedicalRecord, Medication, Allergy, Condition
- **Value Objects**: BloodType, MedicalCondition, Dosage, MedicationSchedule
- **Responsibilities**: Medical history, medication management, health conditions

### 3. User Management Context

- **Aggregate Root**: User
- **Entities**: Doctor, Nurse, Admin, Patient (read-only view)
- **Value Objects**: UserId, Role, Permissions, Credentials
- **Responsibilities**: Authentication, authorization, role management

### 4. Scheduling Context

- **Aggregate Root**: Appointment
- **Entities**: Appointment, TimeSlot, Schedule
- **Value Objects**: AppointmentTime, Duration, AppointmentType
- **Responsibilities**: Appointment scheduling, calendar management, availability

## 🧩 Domain Principles Applied

### Aggregates

- **Patient Aggregate**: Ensures consistency of patient data, contact info, and basic medical info
- **MedicalRecord Aggregate**: Manages complex medical history with business rules
- **User Aggregate**: Handles user roles, permissions, and authentication state
- **Appointment Aggregate**: Manages scheduling with business rules and constraints

### Value Objects

- Immutable objects representing domain concepts
- Rich validation and business logic
- Type safety and domain expressiveness

### Domain Services

- Complex business logic that doesn't belong to a single entity
- Cross-aggregate operations
- Medical calculation services
- Validation services

### Repository Pattern

- Abstract data access
- Domain-focused interfaces
- Decoupled from infrastructure

## 🔒 Business Rules & Invariants

### Patient Domain

- Patient must have valid contact information
- Emergency contact is required for minors
- Medical allergies must be verified before medication prescription

### Medical Domain

- Medication dosages must be within safe ranges
- Drug interactions must be checked
- Medical history changes require authorization

### User Domain

- Role-based access control
- Doctors can access all patient records
- Nurses have limited access based on assignment
- Admins have system-wide access but limited medical data access

### Scheduling Domain

- Appointments cannot overlap for the same doctor
- Minimum time between appointments
- Working hours constraints
