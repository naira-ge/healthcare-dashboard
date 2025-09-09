import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

import { PatientFilters, PaginationParams } from '@/types/patient';

interface PatientState {
  // Search and filters
  searchQuery: string;
  filters: PatientFilters;

  // Pagination
  pagination: PaginationParams;

  // UI states
  selectedPatientIds: string[];
  viewMode: 'table' | 'card' | 'compact';

  // Form state
  formDrafts: Record<string, unknown>;

  // Actions
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<PatientFilters>) => void;
  clearFilters: () => void;

  setPagination: (pagination: Partial<PaginationParams>) => void;
  resetPagination: () => void;

  setSelectedPatients: (ids: string[]) => void;
  togglePatientSelection: (id: string) => void;
  clearSelection: () => void;

  setViewMode: (mode: 'table' | 'card' | 'compact') => void;

  // Form draft management
  saveFormDraft: (formId: string, data: unknown) => void;
  getFormDraft: (formId: string) => unknown;
  clearFormDraft: (formId: string) => void;
  clearAllFormDrafts: () => void;
}

export const usePatientStore = create<PatientState>()(
  devtools(
    (set, get) => ({
      // Initial state
      searchQuery: '',
      filters: {
        status: 'all'
      },
      pagination: {
        page: 1,
        limit: 20,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      },
      selectedPatientIds: [],
      viewMode: 'table',
      formDrafts: {},

      // Search actions
      setSearchQuery: (query: string) =>
        set(
          { searchQuery: query, pagination: { ...get().pagination, page: 1 } },
          false,
          'setSearchQuery'
        ),

      setFilters: (newFilters: Partial<PatientFilters>) =>
        set(
          (state) => ({
            filters: { ...state.filters, ...newFilters },
            pagination: { ...state.pagination, page: 1 }
          }),
          false,
          'setFilters'
        ),

      clearFilters: () =>
        set(
          {
            filters: { status: 'all' },
            searchQuery: '',
            pagination: { ...get().pagination, page: 1 }
          },
          false,
          'clearFilters'
        ),

      // Pagination actions
      setPagination: (newPagination: Partial<PaginationParams>) =>
        set(
          (state) => ({
            pagination: { ...state.pagination, ...newPagination }
          }),
          false,
          'setPagination'
        ),

      resetPagination: () =>
        set(
          (state) => ({
            pagination: { ...state.pagination, page: 1 }
          }),
          false,
          'resetPagination'
        ),

      // Selection actions
      setSelectedPatients: (ids: string[]) =>
        set({ selectedPatientIds: ids }, false, 'setSelectedPatients'),

      togglePatientSelection: (id: string) =>
        set(
          (state) => {
            const isSelected = state.selectedPatientIds.includes(id);
            return {
              selectedPatientIds: isSelected
                ? state.selectedPatientIds.filter(
                    (selectedId) => selectedId !== id
                  )
                : [...state.selectedPatientIds, id]
            };
          },
          false,
          'togglePatientSelection'
        ),

      clearSelection: () =>
        set({ selectedPatientIds: [] }, false, 'clearSelection'),

      // View mode actions
      setViewMode: (mode: 'table' | 'card' | 'compact') =>
        set({ viewMode: mode }, false, 'setViewMode'),

      // Form draft actions
      saveFormDraft: (formId: string, data: unknown) =>
        set(
          (state) => ({
            formDrafts: { ...state.formDrafts, [formId]: data }
          }),
          false,
          'saveFormDraft'
        ),

      getFormDraft: (formId: string) => get().formDrafts[formId],

      clearFormDraft: (formId: string) =>
        set(
          (state) => {
            const { [formId]: _removed, ...rest } = state.formDrafts;
            return { formDrafts: rest };
          },
          false,
          'clearFormDraft'
        ),

      clearAllFormDrafts: () =>
        set({ formDrafts: {} }, false, 'clearAllFormDrafts')
    }),
    {
      name: 'PatientStore'
    }
  )
);

// Selector hooks for performance
export const useSearchQuery = () =>
  usePatientStore((state) => state.searchQuery);
export const usePatientFilters = () =>
  usePatientStore((state) => state.filters);
export const usePatientPagination = () =>
  usePatientStore((state) => state.pagination);
export const useSelectedPatients = () =>
  usePatientStore((state) => state.selectedPatientIds);
export const usePatientViewMode = () =>
  usePatientStore((state) => state.viewMode);

// Action hooks - Fixed infinite loop by using individual selectors
export const usePatientActions = () => {
  const setSearchQuery = usePatientStore((state) => state.setSearchQuery);
  const setFilters = usePatientStore((state) => state.setFilters);
  const clearFilters = usePatientStore((state) => state.clearFilters);
  const setPagination = usePatientStore((state) => state.setPagination);
  const resetPagination = usePatientStore((state) => state.resetPagination);
  const setSelectedPatients = usePatientStore(
    (state) => state.setSelectedPatients
  );
  const togglePatientSelection = usePatientStore(
    (state) => state.togglePatientSelection
  );
  const clearSelection = usePatientStore((state) => state.clearSelection);
  const setViewMode = usePatientStore((state) => state.setViewMode);
  const saveFormDraft = usePatientStore((state) => state.saveFormDraft);
  const getFormDraft = usePatientStore((state) => state.getFormDraft);
  const clearFormDraft = usePatientStore((state) => state.clearFormDraft);
  const clearAllFormDrafts = usePatientStore(
    (state) => state.clearAllFormDrafts
  );

  return {
    setSearchQuery,
    setFilters,
    clearFilters,
    setPagination,
    resetPagination,
    setSelectedPatients,
    togglePatientSelection,
    clearSelection,
    setViewMode,
    saveFormDraft,
    getFormDraft,
    clearFormDraft,
    clearAllFormDrafts
  };
};
