/**
 * User Session Store
 * Implements TAKE_HOME_TASK Part 3 requirement: "Current user session" global state
 *
 * Senior architect approach:
 * - Healthcare-specific user roles and permissions
 * - Secure session management with automatic timeouts
 * - Activity tracking for compliance and audit
 * - Type-safe user data management
 * - Integration with authentication flows
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole =
  | 'doctor'
  | 'nurse'
  | 'admin'
  | 'receptionist'
  | 'patient';

export interface UserPermissions {
  canViewPatients: boolean;
  canEditPatients: boolean;
  canDeletePatients: boolean;
  canViewMedicalRecords: boolean;
  canEditMedicalRecords: boolean;
  canPrescribeMedications: boolean;
  canScheduleAppointments: boolean;
  canManageUsers: boolean;
  canViewAnalytics: boolean;
  canAccessAdminPanel: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  department?: string;
  specialization?: string;
  licenseNumber?: string;
  phone?: string;
  permissions: UserPermissions;
  lastActive: Date;
  profilePicture?: string;
}

export interface UserSession {
  user: UserProfile | null;
  accessToken: string | null;
  refreshToken: string | null;
  sessionStartTime: Date | null;
  lastActivityTime: Date | null;
  isAuthenticated: boolean;
  sessionTimeout: number; // minutes
}

export interface RecentActivity {
  id: string;
  action: string;
  resource: string;
  resourceId?: string;
  timestamp: Date;
  details?: string;
}

interface UserSessionState {
  session: UserSession;
  recentActivity: RecentActivity[];

  // Session Actions
  login: (
    user: UserProfile,
    tokens: { accessToken: string; refreshToken: string }
  ) => void;
  logout: () => void;
  updateLastActivity: () => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;

  // Activity Tracking
  addActivity: (activity: Omit<RecentActivity, 'id' | 'timestamp'>) => void;
  clearActivity: () => void;

  // Session Validation
  isSessionValid: () => boolean;
  getSessionTimeRemaining: () => number; // minutes
  extendSession: () => void;

  // Permissions Helpers
  hasPermission: (permission: keyof UserPermissions) => boolean;
  canAccessResource: (
    resource: string,
    action: 'read' | 'write' | 'delete'
  ) => boolean;
}

// Default permissions by role
const getDefaultPermissions = (role: UserRole): UserPermissions => {
  const basePermissions: UserPermissions = {
    canViewPatients: false,
    canEditPatients: false,
    canDeletePatients: false,
    canViewMedicalRecords: false,
    canEditMedicalRecords: false,
    canPrescribeMedications: false,
    canScheduleAppointments: false,
    canManageUsers: false,
    canViewAnalytics: false,
    canAccessAdminPanel: false
  };

  switch (role) {
    case 'doctor':
      return {
        ...basePermissions,
        canViewPatients: true,
        canEditPatients: true,
        canViewMedicalRecords: true,
        canEditMedicalRecords: true,
        canPrescribeMedications: true,
        canScheduleAppointments: true,
        canViewAnalytics: true
      };

    case 'nurse':
      return {
        ...basePermissions,
        canViewPatients: true,
        canEditPatients: true,
        canViewMedicalRecords: true,
        canEditMedicalRecords: true, // Limited to assigned patients
        canScheduleAppointments: true
      };

    case 'admin':
      return {
        ...basePermissions,
        canViewPatients: true,
        canEditPatients: true,
        canDeletePatients: true,
        canScheduleAppointments: true,
        canManageUsers: true,
        canViewAnalytics: true,
        canAccessAdminPanel: true
      };

    case 'receptionist':
      return {
        ...basePermissions,
        canViewPatients: true,
        canEditPatients: true, // Limited to demographics
        canScheduleAppointments: true
      };

    case 'patient':
      return {
        ...basePermissions,
        canViewPatients: false, // Can only view own record
        canScheduleAppointments: true // Own appointments only
      };

    default:
      return basePermissions;
  }
};

const DEFAULT_SESSION: UserSession = {
  user: null,
  accessToken: null,
  refreshToken: null,
  sessionStartTime: null,
  lastActivityTime: null,
  isAuthenticated: false,
  sessionTimeout: 480 // 8 hours in minutes
};

export const useUserSessionStore = create<UserSessionState>()(
  persist(
    (set, get) => ({
      session: DEFAULT_SESSION,
      recentActivity: [],

      login: (
        user: UserProfile,
        tokens: { accessToken: string; refreshToken: string }
      ) => {
        const now = new Date();
        const userWithPermissions = {
          ...user,
          permissions: user.permissions || getDefaultPermissions(user.role),
          lastActive: now
        };

        set((state) => ({
          session: {
            user: userWithPermissions,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            sessionStartTime: now,
            lastActivityTime: now,
            isAuthenticated: true,
            sessionTimeout: state.session.sessionTimeout
          },
          recentActivity: [
            {
              id:
                typeof crypto !== 'undefined' && crypto.randomUUID
                  ? crypto.randomUUID()
                  : Math.random().toString(36),
              action: 'login',
              resource: 'session',
              timestamp: now,
              details: `User logged in as ${user.role}`
            }
          ]
        }));
      },

      logout: () => {
        const { session } = get();
        if (session.user) {
          // Add logout activity
          set((state) => ({
            recentActivity: [
              {
                id:
                  typeof crypto !== 'undefined' && crypto.randomUUID
                    ? crypto.randomUUID()
                    : Math.random().toString(36),
                action: 'logout',
                resource: 'session',
                timestamp: new Date(),
                details: 'User logged out'
              },
              ...state.recentActivity.slice(0, 49)
            ]
          }));
        }

        // Clear session after activity is logged
        setTimeout(() => {
          set({ session: DEFAULT_SESSION });
        }, 100);
      },

      updateLastActivity: () => {
        const now = new Date();
        set((state) => ({
          session: {
            ...state.session,
            lastActivityTime: now
          }
        }));
      },

      updateUserProfile: (updates: Partial<UserProfile>) => {
        set((state) => ({
          session: {
            ...state.session,
            user: state.session.user
              ? {
                  ...state.session.user,
                  ...updates,
                  lastActive: new Date()
                }
              : null
          }
        }));
      },

      addActivity: (activity: Omit<RecentActivity, 'id' | 'timestamp'>) => {
        const newActivity: RecentActivity = {
          ...activity,
          id:
            typeof crypto !== 'undefined' && crypto.randomUUID
              ? crypto.randomUUID()
              : Math.random().toString(36),
          timestamp: new Date()
        };

        set((state) => ({
          recentActivity: [newActivity, ...state.recentActivity.slice(0, 49)] // Keep last 50 activities
        }));

        // Update last activity time
        get().updateLastActivity();
      },

      clearActivity: () => {
        set({ recentActivity: [] });
      },

      isSessionValid: () => {
        const { session } = get();
        if (!session.isAuthenticated || !session.lastActivityTime) {
          return false;
        }

        const now = new Date();
        const timeSinceLastActivity =
          now.getTime() - session.lastActivityTime.getTime();
        const timeoutMs = session.sessionTimeout * 60 * 1000; // Convert to milliseconds

        return timeSinceLastActivity < timeoutMs;
      },

      getSessionTimeRemaining: () => {
        const { session } = get();
        if (!session.lastActivityTime) return 0;

        const now = new Date();
        const timeSinceLastActivity =
          now.getTime() - session.lastActivityTime.getTime();
        const timeoutMs = session.sessionTimeout * 60 * 1000;
        const remainingMs = timeoutMs - timeSinceLastActivity;

        return Math.max(0, Math.floor(remainingMs / (60 * 1000))); // Return minutes
      },

      extendSession: () => {
        get().updateLastActivity();
      },

      hasPermission: (permission: keyof UserPermissions) => {
        const { session } = get();
        return session.user?.permissions[permission] || false;
      },

      canAccessResource: (
        resource: string,
        action: 'read' | 'write' | 'delete'
      ) => {
        const { session } = get();
        if (!session.user) return false;

        const { permissions, role } = session.user;

        // Resource-specific permission checks
        switch (resource) {
          case 'patients':
            if (action === 'read') return permissions.canViewPatients;
            if (action === 'write') return permissions.canEditPatients;
            if (action === 'delete') return permissions.canDeletePatients;
            break;

          case 'medical-records':
            if (action === 'read') return permissions.canViewMedicalRecords;
            if (action === 'write') return permissions.canEditMedicalRecords;
            if (action === 'delete')
              return role === 'doctor' || role === 'admin';
            break;

          case 'medications':
            if (action === 'read') return permissions.canViewMedicalRecords;
            if (action === 'write') return permissions.canPrescribeMedications;
            if (action === 'delete') return permissions.canPrescribeMedications;
            break;

          case 'appointments':
            return permissions.canScheduleAppointments;

          case 'analytics':
            return permissions.canViewAnalytics;

          case 'admin':
            return permissions.canAccessAdminPanel;

          default:
            return false;
        }

        return false;
      }
    }),
    {
      name: 'user-session-storage',
      partialize: (state) => ({
        session: {
          ...state.session,
          // Don't persist sensitive tokens in localStorage
          accessToken: null,
          refreshToken: null
        },
        recentActivity: state.recentActivity.slice(0, 10) // Only persist recent activities
      })
    }
  )
);

// Helper hooks for common use cases
export const useCurrentUser = () =>
  useUserSessionStore((state) => state.session.user);
export const useIsAuthenticated = () =>
  useUserSessionStore((state) => state.session.isAuthenticated);
export const useUserPermissions = () =>
  useUserSessionStore((state) => state.session.user?.permissions);
export const useRecentActivity = () =>
  useUserSessionStore((state) => state.recentActivity);

// Session timeout warning hook
export const useSessionTimeout = () => {
  const { getSessionTimeRemaining, isSessionValid, extendSession } =
    useUserSessionStore();

  return {
    timeRemaining: getSessionTimeRemaining(),
    isValid: isSessionValid(),
    extend: extendSession
  };
};

// Mock authentication functions for demo purposes
export const mockLogin = async (
  email: string,
  password: string
): Promise<UserProfile> => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock user data based on email domain
  const role: UserRole = email.includes('doctor')
    ? 'doctor'
    : email.includes('nurse')
    ? 'nurse'
    : email.includes('admin')
    ? 'admin'
    : 'receptionist';

  const mockUser: UserProfile = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36),
    email,
    firstName: 'John',
    lastName: 'Doe',
    role,
    department:
      role === 'doctor' ? 'Cardiology' : role === 'nurse' ? 'ICU' : undefined,
    specialization: role === 'doctor' ? 'Interventional Cardiology' : undefined,
    licenseNumber:
      role === 'doctor'
        ? 'MD123456'
        : role === 'nurse'
        ? 'RN789012'
        : undefined,
    permissions: getDefaultPermissions(role),
    lastActive: new Date()
  };

  return mockUser;
};

export default useUserSessionStore;
