// Authentication and Authorization Types

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  permissions: Permission[];
  lastLogin?: string;
  isActive: boolean;
}

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'receptionist';

export type Permission =
  | 'patient:read'
  | 'patient:write'
  | 'patient:delete'
  | 'user:read'
  | 'user:write'
  | 'user:delete'
  | 'reports:read'
  | 'settings:write';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
