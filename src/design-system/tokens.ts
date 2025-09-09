/**
 * Design System Tokens
 * Modern healthcare dashboard design system following atomic design principles
 */

// Color Palette - Semantic and Healthcare-Focused
export const colors = {
  // Primary Brand Colors
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6', // Main primary
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554'
  },

  // Neutral Grays
  neutral: {
    0: '#ffffff',
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712'
  },

  // Healthcare Status Colors
  status: {
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e', // Active patient
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d'
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b', // Pending status
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f'
    },
    danger: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444', // Critical patient
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d'
    },
    info: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9', // Informational
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e'
    }
  },

  // Healthcare-specific colors
  medical: {
    blood: '#dc2626',
    heart: '#e11d48',
    pulse: '#06b6d4',
    medication: '#8b5cf6',
    emergency: '#f59e0b',
    discharge: '#10b981'
  }
} as const;

// Typography Scale
export const typography = {
  fontFamily: {
    sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
    medical: ['Inter', 'system-ui', 'sans-serif'] // Optimized for medical readability
  },

  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
    '5xl': ['3rem', { lineHeight: '1' }]
  },

  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  },

  letterSpacing: {
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em'
  }
} as const;

// Spacing Scale - 8px base
export const spacing = {
  0: '0px',
  0.5: '0.125rem', // 2px
  1: '0.25rem', // 4px
  1.5: '0.375rem', // 6px
  2: '0.5rem', // 8px
  2.5: '0.625rem', // 10px
  3: '0.75rem', // 12px
  3.5: '0.875rem', // 14px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  7: '1.75rem', // 28px
  8: '2rem', // 32px
  9: '2.25rem', // 36px
  10: '2.5rem', // 40px
  11: '2.75rem', // 44px - Minimum touch target
  12: '3rem', // 48px
  14: '3.5rem', // 56px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
  32: '8rem', // 128px
  40: '10rem', // 160px
  48: '12rem', // 192px
  56: '14rem', // 224px
  64: '16rem' // 256px
} as const;

// Border Radius
export const borderRadius = {
  none: '0px',
  sm: '0.125rem', // 2px
  DEFAULT: '0.25rem', // 4px
  md: '0.375rem', // 6px
  lg: '0.5rem', // 8px
  xl: '0.75rem', // 12px
  '2xl': '1rem', // 16px
  '3xl': '1.5rem', // 24px
  full: '9999px'
} as const;

// Shadows
export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  none: '0 0 #0000',

  // Healthcare-specific shadows
  critical: '0 0 0 3px rgb(239 68 68 / 0.2)',
  success: '0 0 0 3px rgb(34 197 94 / 0.2)',
  warning: '0 0 0 3px rgb(245 158 11 / 0.2)'
} as const;

// Z-Index Scale
export const zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800
} as const;

// Animation Durations
export const animation = {
  duration: {
    instant: '0ms',
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '750ms',
    slowest: '1000ms'
  },

  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',

    // Healthcare-specific easing for medical animations
    heartbeat: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    pulse: 'cubic-bezier(0.4, 0, 0.6, 1)'
  }
} as const;

// Breakpoints for responsive design
export const breakpoints = {
  xs: '475px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
} as const;

// Component-specific tokens
export const components = {
  button: {
    height: {
      sm: spacing[8], // 32px
      md: spacing[10], // 40px
      lg: spacing[11] // 44px
    },
    minWidth: {
      sm: spacing[16], // 64px
      md: spacing[20], // 80px
      lg: spacing[24] // 96px
    },
    padding: {
      sm: `${spacing[1.5]} ${spacing[3]}`, // 6px 12px
      md: `${spacing[2]} ${spacing[4]}`, // 8px 16px
      lg: `${spacing[2.5]} ${spacing[6]}` // 10px 24px
    }
  },

  input: {
    height: {
      sm: spacing[8], // 32px
      md: spacing[10], // 40px
      lg: spacing[12] // 48px
    },
    padding: {
      sm: `${spacing[1.5]} ${spacing[3]}`, // 6px 12px
      md: `${spacing[2]} ${spacing[3]}`, // 8px 12px
      lg: `${spacing[3]} ${spacing[4]}` // 12px 16px
    }
  },

  card: {
    padding: {
      sm: spacing[4], // 16px
      md: spacing[6], // 24px
      lg: spacing[8] // 32px
    },
    gap: {
      sm: spacing[3], // 12px
      md: spacing[4], // 16px
      lg: spacing[6] // 24px
    }
  },

  table: {
    cellPadding: {
      sm: `${spacing[2]} ${spacing[3]}`, // 8px 12px
      md: `${spacing[3]} ${spacing[4]}`, // 12px 16px
      lg: `${spacing[4]} ${spacing[6]}` // 16px 24px
    },
    headerHeight: spacing[12], // 48px
    rowHeight: spacing[14] // 56px
  }
} as const;

// Healthcare-specific design tokens
export const healthcare = {
  statusSizes: {
    indicator: {
      sm: spacing[2], // 8px
      md: spacing[3], // 12px
      lg: spacing[4] // 16px
    }
  },

  urgencyLevels: {
    normal: {
      color: colors.neutral[600],
      background: colors.neutral[50],
      border: colors.neutral[200]
    },
    urgent: {
      color: colors.status.warning[700],
      background: colors.status.warning[50],
      border: colors.status.warning[200]
    },
    critical: {
      color: colors.status.danger[700],
      background: colors.status.danger[50],
      border: colors.status.danger[200]
    }
  },

  animations: {
    heartbeat: {
      keyframes: {
        '0%, 100%': { transform: 'scale(1)' },
        '50%': { transform: 'scale(1.05)' }
      },
      duration: animation.duration.slowest,
      timing: animation.easing.heartbeat,
      iteration: 'infinite'
    },

    pulse: {
      keyframes: {
        '0%, 100%': { opacity: '1' },
        '50%': { opacity: '0.5' }
      },
      duration: animation.duration.slowest,
      timing: animation.easing.pulse,
      iteration: 'infinite'
    }
  }
} as const;

// Export all tokens
export const designTokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  zIndex,
  animation,
  breakpoints,
  components,
  healthcare
} as const;

export type DesignTokens = typeof designTokens;
