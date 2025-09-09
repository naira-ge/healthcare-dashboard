/**
 * Design System Component Types
 * Shared types and interfaces for all design system components
 */

import React from 'react';
import { VariantProps as CVAVariantProps } from 'class-variance-authority';

// Base component props
export interface BaseComponentProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
  'data-testid'?: string;
}

// Variant props from class-variance-authority
export type VariantProps<T> = CVAVariantProps<T>;

// Common component props
export type ComponentProps<T extends React.ElementType> =
  React.ComponentPropsWithoutRef<T> & BaseComponentProps;

// Size variants
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Color variants
export type ColorVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral';

// Status variants for healthcare
export type PatientStatus =
  | 'active'
  | 'inactive'
  | 'critical'
  | 'pending'
  | 'discharged';

// Urgency levels for healthcare
export type UrgencyLevel = 'normal' | 'urgent' | 'critical';

// Common button variants
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'ghost'
  | 'outline';

// Badge variants
export type BadgeVariant = ColorVariant | PatientStatus;

// Input states
export type InputState = 'default' | 'error' | 'success' | 'disabled';

// Loading states
export interface LoadingState {
  loading?: boolean;
  loadingText?: string;
}

// Error states
export interface ErrorState {
  error?: string | boolean;
  errorMessage?: string;
}

// Form field props
export interface FormFieldProps extends BaseComponentProps {
  label?: string;
  required?: boolean;
  error?: string;
  helpText?: string;
  disabled?: boolean;
}

// Icon props
export interface IconProps extends BaseComponentProps {
  name: string;
  size?: Size;
  color?: string;
  'aria-label'?: string;
}

// Layout props
export interface LayoutProps extends BaseComponentProps {
  spacing?: Size;
  direction?: 'row' | 'column';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
  gap?: Size;
}

// Table column definition
export interface TableColumn<T = any> {
  key: keyof T | string;
  title: string;
  sortable?: boolean;
  width?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T, index: number) => React.ReactNode;
  headerRender?: () => React.ReactNode;
}

// Table props
export interface TableProps<T = any> extends BaseComponentProps {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
  keyExtractor?: (item: T, index: number) => string;
  onRowClick?: (row: T, index: number) => void;
  selectedRows?: string[];
  onSelectionChange?: (selectedKeys: string[]) => void;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (key: string, order: 'asc' | 'desc') => void;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
  };
}

// Search props
export interface SearchProps extends BaseComponentProps {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  loading?: boolean;
  debounceMs?: number;
  showClearButton?: boolean;
  icon?: React.ReactNode;
}

// Modal props
export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  showCloseButton?: boolean;
}

// Toast props
export interface ToastProps extends BaseComponentProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  persistent?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
  onDismiss: (id: string) => void;
}

// Healthcare-specific types
export interface PatientStatusProps extends BaseComponentProps {
  status: PatientStatus;
  size?: Size;
  showLabel?: boolean;
  animated?: boolean;
}

export interface UrgencyProps extends BaseComponentProps {
  level: UrgencyLevel;
  size?: Size;
  showLabel?: boolean;
  pulse?: boolean;
}

export interface VitalSignProps extends BaseComponentProps {
  label: string;
  value: string | number;
  unit?: string;
  status?: 'normal' | 'warning' | 'critical';
  trend?: 'up' | 'down' | 'stable';
  size?: Size;
}

// Form wizard types
export interface FormStep {
  id: string;
  title: string;
  description?: string;
  optional?: boolean;
  component: React.ComponentType<any>;
  validation?: (data: any) => boolean | Promise<boolean>;
}

export interface FormWizardProps extends BaseComponentProps {
  steps: FormStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
  onComplete: (data: any) => void;
  onCancel?: () => void;
  data?: any;
  showProgress?: boolean;
  allowStepNavigation?: boolean;
}

// Data table filter types
export interface TableFilter {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'dateRange' | 'number';
  options?: { label: string; value: string }[];
  placeholder?: string;
}

export interface DataTableProps<T = any> extends TableProps<T> {
  title?: string;
  description?: string;
  filters?: TableFilter[];
  searchable?: boolean;
  searchPlaceholder?: string;
  exportable?: boolean;
  refreshable?: boolean;
  onRefresh?: () => void;
  onExport?: (format: 'csv' | 'xlsx' | 'pdf') => void;
  toolbar?: React.ReactNode;
  actions?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: (selectedRows: T[]) => void;
    variant?: ButtonVariant;
    disabled?: boolean;
  }>;
}

// Event handler types
export type EventHandler<T = any> = (event: T) => void;
export type ClickHandler = EventHandler<React.MouseEvent>;
export type ChangeHandler<T = string> = (value: T) => void;
export type SubmitHandler<T = any> = (data: T) => void | Promise<void>;

// Accessibility props
export interface AccessibilityProps {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-selected'?: boolean;
  'aria-disabled'?: boolean;
  'aria-hidden'?: boolean;
  role?: string;
  tabIndex?: number;
}

// Polymorphic component props
export type PolymorphicProps<T extends React.ElementType> = {
  as?: T;
} & React.ComponentPropsWithoutRef<T>;

// Responsive value type
export type ResponsiveValue<T> =
  | T
  | {
      xs?: T;
      sm?: T;
      md?: T;
      lg?: T;
      xl?: T;
      '2xl'?: T;
    };

// Animation props
export interface AnimationProps {
  animate?: boolean;
  duration?: 'fast' | 'normal' | 'slow';
  delay?: number;
  easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'bounce';
}

// Interaction states
export interface InteractionStates {
  hover?: boolean;
  focus?: boolean;
  active?: boolean;
  disabled?: boolean;
  readonly?: boolean;
}

// Theme context type
export interface ThemeContextValue {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  isDark: boolean;
}
