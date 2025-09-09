/**
 * Global Search Input Component
 * Enhanced search with autocomplete, keyboard navigation, and quick actions
 * Frontend Architecture: Advanced search UX patterns
 */

'use client';

import React, { useRef, useEffect, useState } from 'react';
import {
  Search,
  User,
  Calendar,
  ArrowRight,
  Clock,
  Command,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGlobalSearch } from '@/context/GlobalSearchContext';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import Link from 'next/link';

interface GlobalSearchInputProps {
  className?: string;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function GlobalSearchInput({
  className,
  placeholder = 'Search patients or appointments...',
  size = 'md'
}: GlobalSearchInputProps) {
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    showResults,
    setShowResults,
    clearSearch,
    navigateToPatients
  } = useGlobalSearch();

  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: 'h-8 text-sm',
    md: 'h-10 text-sm',
    lg: 'h-12 text-base'
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showResults || searchResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < searchResults.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : searchResults.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
          const result = searchResults[selectedIndex];
          window.location.href = result.href;
        } else if (searchQuery.trim()) {
          navigateToPatients(searchQuery);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setShowResults(false);
        inputRef.current?.blur();
        break;
    }
  };

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        resultsRef.current &&
        !resultsRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowResults]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(-1);
  }, [searchResults]);

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'patient':
        return User;
      case 'appointment':
        return Calendar;
      default:
        return Search;
    }
  };

  const handleResultClick = (result: any) => {
    setShowResults(false);
    setSearchQuery('');
  };

  return (
    <div className='relative'>
      {/* Search Input */}
      <div className='relative'>
        <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
          {isSearching ? (
            <Loader2 className='w-4 h-4 text-neutral-400 animate-spin' />
          ) : (
            <Search className='w-4 h-4 text-neutral-400' />
          )}
        </div>

        <input
          ref={inputRef}
          type='text'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            setIsFocused(true);
            if (searchQuery.trim()) setShowResults(true);
          }}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={cn(
            'w-full pl-10 pr-12 py-2 bg-white border border-neutral-200 rounded-lg',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
            'transition-all duration-200',
            'placeholder:text-neutral-400',
            sizeClasses[size],
            isFocused && 'shadow-md',
            className
          )}
        />

        {/* Keyboard shortcut hint */}
        {!isFocused && !searchQuery && (
          <div className='absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none'>
            <div className='flex items-center space-x-1 text-xs text-neutral-400'>
              <Command className='w-3 h-3' />
              <span>K</span>
            </div>
          </div>
        )}

        {/* Clear button */}
        {searchQuery && (
          <button
            onClick={clearSearch}
            className='absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-600'
          >
            <span className='text-lg'>×</span>
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {showResults && (searchResults.length > 0 || searchQuery.trim()) && (
        <div
          ref={resultsRef}
          className='absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto'
        >
          {/* Results */}
          {searchResults.length > 0 ? (
            <div className='py-2'>
              {searchResults.map((result, index) => {
                const Icon = getResultIcon(result.type);
                const isSelected = index === selectedIndex;

                return (
                  <Link
                    key={result.id}
                    href={result.href}
                    onClick={() => handleResultClick(result)}
                    className={cn(
                      'flex items-center px-4 py-3 hover:bg-neutral-50 transition-colors cursor-pointer',
                      isSelected && 'bg-primary-50'
                    )}
                  >
                    <div
                      className={cn(
                        'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mr-3',
                        result.type === 'patient'
                          ? 'bg-blue-100 text-blue-600'
                          : result.type === 'appointment'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-purple-100 text-purple-600'
                      )}
                    >
                      <Icon className='w-4 h-4' />
                    </div>

                    <div className='flex-1 min-w-0'>
                      <div className='flex items-center space-x-2'>
                        <p className='text-sm font-medium text-neutral-900 truncate'>
                          {result.title}
                        </p>
                        {result.data?.medicalInfo?.status && (
                          <PatientStatusBadge
                            status={result.data.medicalInfo.status}
                            size='sm'
                          />
                        )}
                      </div>
                      <p className='text-xs text-neutral-500 truncate'>
                        {result.subtitle}
                      </p>
                    </div>

                    <ArrowRight className='w-4 h-4 text-neutral-400' />
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className='px-4 py-8 text-center'>
              <Search className='w-8 h-8 text-neutral-400 mx-auto mb-2' />
              <p className='text-sm text-neutral-500 mb-2'>No results found</p>
              <p className='text-xs text-neutral-400'>
                Try different keywords or search terms
              </p>
            </div>
          )}

          {/* View All Results Footer */}
          {searchQuery.trim() && searchResults.length > 0 && (
            <div className='border-t border-neutral-100 p-2'>
              <button
                onClick={() => navigateToPatients(searchQuery)}
                className='w-full flex items-center justify-center px-4 py-2 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors'
              >
                <span>View all results for "{searchQuery}"</span>
                <ArrowRight className='w-4 h-4 ml-2' />
              </button>
            </div>
          )}

          {/* Quick Tips */}
          {!searchQuery.trim() && (
            <div className='px-4 py-6 border-t border-neutral-100'>
              <p className='text-xs font-medium text-neutral-700 mb-3'>
                Quick search tips:
              </p>
              <div className='space-y-2 text-xs text-neutral-500'>
                <div className='flex items-center space-x-2'>
                  <div className='w-6 h-6 bg-blue-100 rounded flex items-center justify-center'>
                    <User className='w-3 h-3 text-blue-600' />
                  </div>
                  <span>Search by patient name, email, or ID</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-6 h-6 bg-green-100 rounded flex items-center justify-center'>
                    <Calendar className='w-3 h-3 text-green-600' />
                  </div>
                  <span>Type "appointment" for scheduling</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-6 h-6 bg-purple-100 rounded flex items-center justify-center'>
                    <FileText className='w-3 h-3 text-purple-600' />
                  </div>
                  <span>Search medical conditions or allergies</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default GlobalSearchInput;
