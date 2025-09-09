/**
 * Global Search Context
 * Manages global search state and patient search functionality
 * Frontend Architecture: Centralized search state management
 */

'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { usePatients } from '@/hooks/usePatients';
import { Patient } from '@/types/patient';

interface SearchResult {
  id: string;
  type: 'patient' | 'appointment' | 'record';
  title: string;
  subtitle: string;
  href: string;
  data: any;
}

interface GlobalSearchContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: SearchResult[];
  isSearching: boolean;
  showResults: boolean;
  setShowResults: (show: boolean) => void;
  clearSearch: () => void;
  executeSearch: (query: string) => void;
  navigateToPatients: (query?: string) => void;
}

const GlobalSearchContext = createContext<GlobalSearchContextType | undefined>(undefined);

export function GlobalSearchProvider({ children }: { children: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  const router = useRouter();
  const pathname = usePathname();
  const { data: patientsResponse } = usePatients();
  const patients = patientsResponse?.data || [];

  // Debounced search execution
  const executeSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    setShowResults(true);

    // Simulate API delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 150));

    const results: SearchResult[] = [];
    const lowerQuery = query.toLowerCase();

    // Search patients
    const matchingPatients = patients.filter(patient => 
      `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(lowerQuery) ||
      patient.email.toLowerCase().includes(lowerQuery) ||
      patient.phone.includes(query) ||
      patient.id.toLowerCase().includes(lowerQuery) ||
      (patient.medicalInfo?.conditions?.some(condition => 
        condition.toLowerCase().includes(lowerQuery)
      )) ||
      (patient.medicalInfo?.allergies?.some(allergy => 
        allergy.toLowerCase().includes(lowerQuery)
      ))
    ).slice(0, 8); // Limit results for performance

    matchingPatients.forEach(patient => {
      const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();
      results.push({
        id: patient.id,
        type: 'patient',
        title: `${patient.firstName} ${patient.lastName}`,
        subtitle: `${age} years old • ${patient.medicalInfo?.status || 'inactive'} • ${patient.email}`,
        href: `/patients/${patient.id}`,
        data: patient
      });
    });

    // Add quick actions if relevant
    if (lowerQuery.includes('add') || lowerQuery.includes('new') || lowerQuery.includes('create')) {
      results.unshift({
        id: 'new-patient',
        type: 'patient',
        title: 'Add New Patient',
        subtitle: 'Create a new patient record',
        href: '/patients/new',
        data: null
      });
    }

    if (lowerQuery.includes('appointment') || lowerQuery.includes('schedule')) {
      results.unshift({
        id: 'appointments',
        type: 'appointment',
        title: 'Appointments',
        subtitle: 'View and manage appointments',
        href: '/appointments',
        data: null
      });
    }

    setSearchResults(results);
    setIsSearching(false);
  }, [patients]);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      executeSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, executeSearch]);

  // Clear search when navigating
  useEffect(() => {
    setShowResults(false);
  }, [pathname]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSearchResults([]);
    setShowResults(false);
  }, []);

  const navigateToPatients = useCallback((query?: string) => {
    if (query) {
      // Store the search query in sessionStorage for the patients page to pick up
      sessionStorage.setItem('globalSearchQuery', query);
    }
    router.push('/patients');
    setShowResults(false);
  }, [router]);

  const value: GlobalSearchContextType = {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    showResults,
    setShowResults,
    clearSearch,
    executeSearch,
    navigateToPatients
  };

  return (
    <GlobalSearchContext.Provider value={value}>
      {children}
    </GlobalSearchContext.Provider>
  );
}

export function useGlobalSearch() {
  const context = useContext(GlobalSearchContext);
  if (context === undefined) {
    throw new Error('useGlobalSearch must be used within a GlobalSearchProvider');
  }
  return context;
}

export default GlobalSearchContext;
