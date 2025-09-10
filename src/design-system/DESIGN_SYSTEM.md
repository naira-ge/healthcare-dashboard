# Healthcare Dashboard Design System

## Overview

Our design system follows **Domain-Driven Design (DDD)** principles to create reusable, maintainable, and scalable UI components specifically tailored for healthcare applications. This system ensures consistency across the entire application while providing flexibility for domain-specific requirements.

## Architecture Principles

### 1. Domain-Driven Design Integration

- **Value Objects**: `PatientStatus`, `AppointmentStatus` encapsulate business logic
- **Domain Services**: Status transitions, validation rules
- **Component Abstraction**: UI components reflect domain concepts

### 2. Component Hierarchy

```
Design System
├── Atoms (Basic elements)
│   ├── Button, Input, Select
│   └── Text, Icon, Divider
├── Molecules (Combined atoms)
│   ├── FormField, SearchInput
│   └── Badge, StatusIndicator
├── Organisms (Complex UI patterns)
│   ├── FilterControls, EntityCard
│   └── DataTable, FormWizard
└── Templates (Page layouts)
    ├── DashboardLayout
    └── FormLayout
```

### 3. Healthcare-Specific Components

- **PatientStatusBadge**: Domain-aware status display
- **UrgencyIndicator**: Medical priority visualization
- **EntityCard**: Flexible card for patients/appointments/users

## Core Components

### FormField Enhanced

```typescript
<FormField
  label='Patient Status'
  required
  tooltip='Current medical status of the patient'
  variant='healthcare'
  size='md'
  error={errors.status?.message}
>
  <Select options={statusOptions} />
</FormField>
```

**Features:**

- Tooltip support for medical terminology
- Healthcare-specific styling variants
- Accessibility compliance (WCAG 2.1 AA)
- Consistent error handling

### Select Component

```typescript
<Select
  options={PatientStatus.getStatusOptions()}
  variant='healthcare'
  placeholder='Select patient status'
  size='md'
/>
```

**Features:**

- Domain-aware option styling (color-coded by status)
- Keyboard navigation
- Screen reader support
- Consistent visual hierarchy

### FilterControls

```typescript
<FilterControls
  searchQuery={query}
  onSearchChange={setQuery}
  filters={[
    {
      id: 'status',
      label: 'Patient Status',
      options: PatientStatus.getStatusOptions(),
      value: statusFilter,
      onChange: setStatusFilter,
      variant: 'healthcare'
    }
  ]}
  viewMode={viewMode}
  onViewModeChange={setViewMode}
  variant='healthcare'
/>
```

**Benefits:**

- Consistent filter layout across management pages
- Responsive design (mobile-first)
- Integrated view mode toggle
- Search + filter coordination

### EntityCard

```typescript
<EntityCard
  header={{
    title: patient.name,
    subtitle: patient.email,
    status: { label: 'Active', variant: 'success' },
    priority: { label: 'High', level: 'high' }
  }}
  metrics={[
    { id: 'age', label: 'Age', value: '45', unit: 'years', icon: <User /> },
    { id: 'visits', label: 'Visits', value: '12', color: 'blue' }
  ]}
  actions={[
    { id: 'view', label: 'View', onClick: () => {}, icon: <Eye /> },
    { id: 'edit', label: 'Edit', onClick: () => {}, icon: <Edit /> }
  ]}
  variant='healthcare'
  interactive
  onClick={() => navigate(`/patients/${patient.id}`)}
/>
```

**Features:**

- Flexible content structure
- Status and priority indicators
- Metric display with icons and colors
- Customizable action buttons
- Interactive states for navigation

## Domain Value Objects

### PatientStatus Value Object

```typescript
const status = new PatientStatus('active');

// Business logic encapsulated
status.canTransitionTo('critical'); // true
status.isCritical(); // false
status.getColor(); // 'green'
status.getAllowedTransitions(); // ['inactive', 'critical', 'discharged']

// UI integration
const options = PatientStatus.getStatusOptions();
// [{ value: 'active', label: 'Active', color: 'green' }, ...]
```

**Benefits:**

- Encapsulates business rules
- Type-safe status management
- Consistent UI representation
- Validation and transitions

### AppointmentStatus Value Object

```typescript
const appointment = new AppointmentStatus('scheduled');

appointment.canTransitionTo('confirmed'); // true
appointment.isActive(); // true
appointment.requiresAction(); // true
```

## Design Tokens

### Colors (Healthcare Theme)

```scss
// Primary healthcare blues
--color-medical-primary: #3b82f6;
--color-medical-secondary: #6366f1;

// Status colors
--color-status-active: #10b981;
--color-status-critical: #ef4444;
--color-status-pending: #f59e0b;

// Neutral grays
--color-neutral-50: #f9fafb;
--color-neutral-800: #1f2937;
```

### Typography

```scss
// Font weights
--font-weight-normal: 400;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-extrabold: 800;

// Medical UI emphasis
--font-weight-medical-label: 700; // Bold for medical labels
--font-weight-medical-value: 800; // Extra bold for values
```

### Spacing

```scss
// Component spacing
--spacing-component: 1.5rem; // 24px - standard component gap
--spacing-section: 3rem; // 48px - section spacing
--spacing-page: 4rem; // 64px - page margins
```

## Usage Examples

### Patient Management Page

```typescript
function PatientListPage() {
  return (
    <div className='space-y-6'>
      <FilterControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={[
          {
            id: 'status',
            options: PatientStatus.getStatusOptions(),
            value: statusFilter,
            onChange: setStatusFilter
          }
        ]}
        variant='healthcare'
      />

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {patients.map((patient) => (
          <EntityCard
            key={patient.id}
            header={{
              title: patient.name,
              status: {
                label: new PatientStatus(patient.status).getLabel(),
                variant: getStatusVariant(patient.status)
              }
            }}
            variant='healthcare'
          />
        ))}
      </div>
    </div>
  );
}
```

### Form Integration

```typescript
function PatientForm() {
  return (
    <form className='space-y-6'>
      <FormField
        label='Patient Status'
        required
        tooltip='Current medical status affects treatment priorities'
        variant='healthcare'
      >
        <Select
          options={PatientStatus.getStatusOptions()}
          placeholder='Select patient status'
          variant='healthcare'
        />
      </FormField>
    </form>
  );
}
```

## Benefits

### 1. Consistency

- Unified visual language across all healthcare modules
- Standardized interaction patterns
- Consistent spacing and typography

### 2. Maintainability

- Single source of truth for component behavior
- Domain logic encapsulation
- Easy to update across the application

### 3. Accessibility

- WCAG 2.1 AA compliance built-in
- Screen reader support
- Keyboard navigation
- High contrast ratios

### 4. Developer Experience

- TypeScript support with full type safety
- Comprehensive prop interfaces
- Clear documentation and examples
- Domain-aware intellisense

### 5. Performance

- Optimized re-rendering with React.memo
- Tree-shakeable imports
- Lazy-loaded complex components
- Minimal bundle impact

## Migration Guide

### From Legacy Components

1. Replace individual `<select>` elements with `<Select>` component
2. Wrap form fields with enhanced `<FormField>` component
3. Use `<FilterControls>` for management page filters
4. Replace custom cards with `<EntityCard>` component

### Status Management

1. Replace string status checks with Value Objects:

   ```typescript
   // Before
   if (patient.status === 'critical') { ... }

   // After
   const status = new PatientStatus(patient.status);
   if (status.isCritical()) { ... }
   ```

2. Use domain methods for UI logic:

   ```typescript
   // Before
   const color = patient.status === 'active' ? 'green' : 'red';

   // After
   const color = new PatientStatus(patient.status).getColor();
   ```

## Future Enhancements

1. **Theme Provider**: Dynamic theme switching (light/dark/high-contrast)
2. **Advanced Validation**: Domain-specific validation rules
3. **Internationalization**: Multi-language support for medical terms
4. **Animation System**: Consistent transitions and micro-interactions
5. **Layout Patterns**: Responsive grid system for healthcare data
