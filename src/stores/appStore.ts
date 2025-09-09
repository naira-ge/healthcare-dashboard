/**
 * Application Global State Store
 * Manages UI state, notifications, and global application state
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface Toast {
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
}

interface AppState {
  // UI State
  sidebarOpen: boolean;
  theme: 'light' | 'dark' | 'system';

  // Notifications
  toasts: Toast[];

  // Loading states
  globalLoading: boolean;

  // Actions
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;

  // Toast actions
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;

  // Loading actions
  setGlobalLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    (set, get) => ({
      // Initial state
      sidebarOpen: true,
      theme: 'light',
      toasts: [],
      globalLoading: false,

      // UI actions
      setSidebarOpen: (open: boolean) =>
        set({ sidebarOpen: open }, false, 'setSidebarOpen'),

      toggleSidebar: () =>
        set(
          (state) => ({ sidebarOpen: !state.sidebarOpen }),
          false,
          'toggleSidebar'
        ),

      setTheme: (theme: 'light' | 'dark' | 'system') =>
        set({ theme }, false, 'setTheme'),

      // Toast actions
      addToast: (toast: Omit<Toast, 'id'>) => {
        const id = Math.random().toString(36).substring(2);
        const newToast: Toast = {
          id,
          duration: 5000,
          persistent: false,
          ...toast
        };

        set(
          (state) => ({
            toasts: [...state.toasts, newToast]
          }),
          false,
          'addToast'
        );

        // Auto-remove toast after duration (unless persistent)
        if (
          !newToast.persistent &&
          newToast.duration &&
          newToast.duration > 0
        ) {
          setTimeout(() => {
            get().removeToast(id);
          }, newToast.duration);
        }
      },

      removeToast: (id: string) =>
        set(
          (state) => ({
            toasts: state.toasts.filter((toast) => toast.id !== id)
          }),
          false,
          'removeToast'
        ),

      clearToasts: () => set({ toasts: [] }, false, 'clearToasts'),

      // Loading actions
      setGlobalLoading: (loading: boolean) =>
        set({ globalLoading: loading }, false, 'setGlobalLoading')
    }),
    {
      name: 'AppStore'
    }
  )
);

// Selector hooks for performance
export const useSidebarOpen = () => useAppStore((state) => state.sidebarOpen);
export const useTheme = () => useAppStore((state) => state.theme);
export const useToasts = () => useAppStore((state) => state.toasts);
export const useGlobalLoading = () =>
  useAppStore((state) => state.globalLoading);

// Action hooks
export const useAppActions = () =>
  useAppStore((state) => ({
    setSidebarOpen: state.setSidebarOpen,
    toggleSidebar: state.toggleSidebar,
    setTheme: state.setTheme,
    addToast: state.addToast,
    removeToast: state.removeToast,
    clearToasts: state.clearToasts,
    setGlobalLoading: state.setGlobalLoading
  }));
