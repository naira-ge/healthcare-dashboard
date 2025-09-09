/**
 * SearchInput Component
 * Advanced search input with debouncing, suggestions, and filters
 */

import React from 'react';
import { Search, X, Filter, Loader2 } from 'lucide-react';
import { cn, debounce } from '../utils';
import { Input } from '../forms/Input';
import { Button } from '../forms/Button';
import { type ComponentProps } from '../types';

export interface SearchInputProps extends ComponentProps<'div'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  loading?: boolean;
  debounceMs?: number;
  showClearButton?: boolean;
  showFilterButton?: boolean;
  onFilterClick?: () => void;
  suggestions?: string[];
  onSuggestionSelect?: (suggestion: string) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SearchInput = React.forwardRef<HTMLDivElement, SearchInputProps>(
  (
    {
      className,
      value,
      onChange,
      onClear,
      placeholder = 'Search...',
      loading = false,
      debounceMs = 300,
      showClearButton = true,
      showFilterButton = false,
      onFilterClick,
      suggestions = [],
      onSuggestionSelect,
      disabled = false,
      size = 'md',
      ...props
    },
    ref
  ) => {
    const [inputValue, setInputValue] = React.useState(value);
    const [showSuggestions, setShowSuggestions] = React.useState(false);
    const [focusedSuggestionIndex, setFocusedSuggestionIndex] = React.useState(-1);
    
    const inputRef = React.useRef<HTMLInputElement>(null);
    const suggestionsRef = React.useRef<HTMLUListElement>(null);
    
    // Debounced onChange
    const debouncedOnChange = React.useMemo(
      () => debounce(onChange, debounceMs),
      [onChange, debounceMs]
    );
    
    // Sync external value changes
    React.useEffect(() => {
      setInputValue(value);
    }, [value]);
    
    // Handle input change
    const handleInputChange = (newValue: string) => {
      setInputValue(newValue);
      debouncedOnChange(newValue);
      
      if (newValue.trim() && suggestions.length > 0) {
        setShowSuggestions(true);
        setFocusedSuggestionIndex(-1);
      } else {
        setShowSuggestions(false);
      }
    };
    
    // Handle clear
    const handleClear = () => {
      setInputValue('');
      onChange('');
      onClear?.();
      setShowSuggestions(false);
      inputRef.current?.focus();
    };
    
    // Handle suggestion selection
    const handleSuggestionSelect = (suggestion: string) => {
      setInputValue(suggestion);
      onChange(suggestion);
      onSuggestionSelect?.(suggestion);
      setShowSuggestions(false);
      setFocusedSuggestionIndex(-1);
      inputRef.current?.focus();
    };
    
    // Handle keyboard navigation
    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (!showSuggestions || suggestions.length === 0) return;
      
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setFocusedSuggestionIndex(prev => 
            prev < suggestions.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          event.preventDefault();
          setFocusedSuggestionIndex(prev => 
            prev > 0 ? prev - 1 : suggestions.length - 1
          );
          break;
        case 'Enter':
          event.preventDefault();
          if (focusedSuggestionIndex >= 0) {
            handleSuggestionSelect(suggestions[focusedSuggestionIndex]);
          }
          break;
        case 'Escape':
          setShowSuggestions(false);
          setFocusedSuggestionIndex(-1);
          break;
      }
    };
    
    // Close suggestions when clicking outside
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          inputRef.current &&
          !inputRef.current.contains(event.target as Node) &&
          suggestionsRef.current &&
          !suggestionsRef.current.contains(event.target as Node)
        ) {
          setShowSuggestions(false);
        }
      };
      
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    const hasValue = inputValue.trim().length > 0;
    const showClear = showClearButton && hasValue && !loading;
    
    const sizeClasses = {
      sm: 'h-8',
      md: 'h-10',
      lg: 'h-12',
    };

    return (
      <div ref={ref} className={cn('relative w-full', className)} {...props}>
        <div className="relative">
          <Input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (inputValue.trim() && suggestions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            placeholder={placeholder}
            disabled={disabled}
            size={size}
            leftIcon={
              loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-neutral-400" />
              ) : (
                <Search className="h-4 w-4 text-neutral-400" />
              )
            }
            rightIcon={
              <div className="flex items-center gap-1">
                {showClear && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="flex items-center justify-center w-4 h-4 text-neutral-400 hover:text-neutral-600 transition-colors"
                    aria-label="Clear search"
                    tabIndex={-1}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                {showFilterButton && (
                  <button
                    type="button"
                    onClick={onFilterClick}
                    className="flex items-center justify-center w-4 h-4 text-neutral-400 hover:text-neutral-600 transition-colors"
                    aria-label="Open filters"
                    tabIndex={-1}
                  >
                    <Filter className="w-3 h-3" />
                  </button>
                )}
              </div>
            }
            className={cn(
              showClear || showFilterButton ? 'pr-12' : '',
              sizeClasses[size]
            )}
            aria-expanded={showSuggestions}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            autoComplete="off"
          />
        </div>
        
        {/* Suggestions dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <ul
            ref={suggestionsRef}
            className={cn(
              'absolute z-50 w-full mt-1 bg-white border border-neutral-200 rounded-md shadow-lg max-h-60 overflow-auto',
              'focus:outline-none'
            )}
            role="listbox"
            aria-label="Search suggestions"
          >
            {suggestions.map((suggestion, index) => (
              <li
                key={suggestion}
                className={cn(
                  'px-3 py-2 text-sm cursor-pointer transition-colors',
                  'hover:bg-neutral-50 active:bg-neutral-100',
                  index === focusedSuggestionIndex && 'bg-primary-50 text-primary-900'
                )}
                role="option"
                aria-selected={index === focusedSuggestionIndex}
                onClick={() => handleSuggestionSelect(suggestion)}
                onMouseEnter={() => setFocusedSuggestionIndex(index)}
              >
                <div className="flex items-center gap-2">
                  <Search className="w-3 h-3 text-neutral-400 flex-shrink-0" />
                  <span className="truncate">{suggestion}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';

export { SearchInput };
