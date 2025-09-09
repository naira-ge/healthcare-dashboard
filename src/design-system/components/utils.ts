/**
 * Design System Utilities
 * Utility functions and helpers for the design system
 */

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cva as createCva } from 'class-variance-authority';

/**
 * Enhanced className merger that combines clsx and tailwind-merge
 * Handles conditional classes and resolves Tailwind conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Re-export cva for component variants
 */
export const cva = createCva;

/**
 * Create responsive classes based on breakpoints
 */
export function createResponsiveClasses<T>(
  value: T | { xs?: T; sm?: T; md?: T; lg?: T; xl?: T; '2xl'?: T },
  classMapper: (val: T) => string
): string {
  if (typeof value === 'object' && value !== null) {
    const classes: string[] = [];

    // Add base class (xs)
    if (value.xs) classes.push(classMapper(value.xs));

    // Add responsive classes
    if (value.sm) classes.push(`sm:${classMapper(value.sm)}`);
    if (value.md) classes.push(`md:${classMapper(value.md)}`);
    if (value.lg) classes.push(`lg:${classMapper(value.lg)}`);
    if (value.xl) classes.push(`xl:${classMapper(value.xl)}`);
    if (value['2xl']) classes.push(`2xl:${classMapper(value['2xl'])}`);

    return classes.join(' ');
  }

  return classMapper(value as T);
}

/**
 * Generate size-based classes
 */
export const sizeVariants = {
  xs: 'text-xs px-2 py-1',
  sm: 'text-sm px-3 py-1.5',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-6 py-3',
  xl: 'text-lg px-8 py-4'
} as const;

/**
 * Generate color-based classes for different component types
 */
export const colorVariants = {
  button: {
    primary:
      'bg-primary-600 hover:bg-primary-700 text-white border-transparent',
    secondary:
      'bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border-neutral-200',
    success: 'bg-green-600 hover:bg-green-700 text-white border-transparent',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white border-transparent',
    danger: 'bg-red-600 hover:bg-red-700 text-white border-transparent',
    ghost:
      'bg-transparent hover:bg-neutral-100 text-neutral-700 border-transparent',
    outline:
      'bg-transparent hover:bg-neutral-50 text-neutral-700 border-neutral-300'
  },
  badge: {
    primary: 'bg-primary-100 text-primary-800 border-primary-200',
    secondary: 'bg-neutral-100 text-neutral-800 border-neutral-200',
    success: 'bg-green-100 text-green-800 border-green-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    danger: 'bg-red-100 text-red-800 border-red-200',
    info: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  text: {
    primary: 'text-neutral-900',
    secondary: 'text-neutral-600',
    success: 'text-green-700',
    warning: 'text-yellow-700',
    danger: 'text-red-700',
    info: 'text-blue-700',
    muted: 'text-neutral-500'
  }
} as const;

/**
 * Healthcare-specific status variants
 */
export const healthcareStatusVariants = {
  active: {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-200',
    indicator: 'bg-green-500'
  },
  inactive: {
    bg: 'bg-neutral-50',
    text: 'text-neutral-700',
    border: 'border-neutral-200',
    indicator: 'bg-neutral-400'
  },
  critical: {
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-200',
    indicator: 'bg-red-500'
  },
  pending: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
    indicator: 'bg-yellow-500'
  },
  discharged: {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
    indicator: 'bg-blue-500'
  }
} as const;

/**
 * Urgency level variants for healthcare
 */
export const urgencyVariants = {
  normal: {
    bg: 'bg-neutral-50',
    text: 'text-neutral-700',
    border: 'border-neutral-200',
    ring: ''
  },
  urgent: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
    ring: 'ring-2 ring-yellow-300 animate-pulse'
  },
  critical: {
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-200',
    ring: 'ring-2 ring-red-300 animate-pulse'
  }
} as const;

/**
 * Focus ring variants for accessibility
 */
export const focusRingVariants = {
  default:
    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
  inset:
    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset',
  none: 'focus:outline-none',
  visible:
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2'
} as const;

/**
 * Animation variants
 */
export const animationVariants = {
  fadeIn: 'animate-in fade-in duration-200',
  fadeOut: 'animate-out fade-out duration-200',
  slideIn: 'animate-in slide-in-from-top-2 duration-200',
  slideOut: 'animate-out slide-out-to-top-2 duration-200',
  scaleIn: 'animate-in zoom-in-95 duration-200',
  scaleOut: 'animate-out zoom-out-95 duration-200',
  heartbeat: 'animate-pulse',
  spin: 'animate-spin'
} as const;

/**
 * Common base classes for components
 */
export const baseClasses = {
  button:
    'inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
  input:
    'flex h-10 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  card: 'rounded-lg border border-neutral-200 bg-white shadow-sm',
  badge:
    'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  table: 'w-full border-collapse border-spacing-0',
  tableHeader: 'border-b border-neutral-200 bg-neutral-50',
  tableCell: 'border-b border-neutral-200 px-4 py-3 text-left'
} as const;

/**
 * Validation utility for component props
 */
export function validateProps<T extends Record<string, any>>(
  props: T,
  requiredProps: (keyof T)[]
): void {
  for (const prop of requiredProps) {
    if (props[prop] === undefined || props[prop] === null) {
      console.warn(`Missing required prop: ${String(prop)}`);
    }
  }
}

/**
 * Create debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Generate unique ID for components
 */
export function generateId(prefix: string = 'id'): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Check if value is empty
 */
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

/**
 * Format bytes to human readable string
 */
export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Clamp number between min and max
 */
export function clamp(number: number, min: number, max: number): number {
  return Math.min(Math.max(number, min), max);
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Create aria props from component props
 */
export function createAriaProps(
  props: Record<string, any>
): Record<string, any> {
  const ariaProps: Record<string, any> = {};

  Object.keys(props).forEach((key) => {
    if (key.startsWith('aria-') || key === 'role') {
      ariaProps[key] = props[key];
    }
  });

  return ariaProps;
}

/**
 * Remove aria props from component props
 */
export function removeAriaProps(
  props: Record<string, any>
): Record<string, any> {
  const cleanProps: Record<string, any> = {};

  Object.keys(props).forEach((key) => {
    if (!key.startsWith('aria-') && key !== 'role') {
      cleanProps[key] = props[key];
    }
  });

  return cleanProps;
}

/**
 * Merge refs utility for forwardRef components
 */
export function mergeRefs<T = any>(
  ...refs: Array<React.MutableRefObject<T> | React.LegacyRef<T>>
): React.RefCallback<T> {
  return (value) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        ref(value);
      } else if (ref != null) {
        (ref as React.MutableRefObject<T | null>).current = value;
      }
    });
  };
}
