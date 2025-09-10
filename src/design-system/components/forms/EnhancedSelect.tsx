/**
 * Enhanced Select Component using react-select
 * Professional, accessible select component with advanced UI/UX
 * Part of the Domain-Driven Design system
 */

'use client';

import React, { forwardRef } from 'react';
import Select, {
  StylesConfig,
  SingleValue,
  MultiValue,
  ActionMeta,
  components,
  DropdownIndicatorProps,
  OptionProps,
  ControlProps
} from 'react-select';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/design-system/components/utils';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
  readonly color?:
    | 'default'
    | 'green'
    | 'blue'
    | 'red'
    | 'purple'
    | 'orange'
    | 'emerald';
  readonly icon?: React.ReactNode;
}

export interface EnhancedSelectProps {
  readonly options: SelectOption[];
  readonly value?: SelectOption | SelectOption[] | null;
  readonly onChange?: (
    newValue: SingleValue<SelectOption> | MultiValue<SelectOption>,
    actionMeta: ActionMeta<SelectOption>
  ) => void;
  readonly placeholder?: string;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly variant?: 'default' | 'healthcare' | 'form';
  readonly error?: boolean;
  readonly helperText?: string;
  readonly label?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly isMulti?: boolean;
  readonly isSearchable?: boolean;
  readonly isClearable?: boolean;
  readonly className?: string;
  readonly id?: string;
  readonly name?: string;
}

// Custom Dropdown Indicator
const CustomDropdownIndicator = (
  props: DropdownIndicatorProps<SelectOption, boolean>
) => {
  return (
    <components.DropdownIndicator {...props}>
      <ChevronDown className='w-4 h-4 text-neutral-500' />
    </components.DropdownIndicator>
  );
};

// Custom Option Component
const CustomOption = (props: OptionProps<SelectOption, boolean>) => {
  const { data, isSelected, isFocused } = props;

  return (
    <components.Option {...props}>
      <div
        className={cn(
          'flex items-center justify-between py-2 px-3',
          isFocused && 'bg-blue-50',
          isSelected && 'bg-blue-100'
        )}
      >
        <div className='flex items-center gap-3'>
          {data.icon && <div className='flex-shrink-0'>{data.icon}</div>}
          <span
            className={cn(
              'font-medium',
              isSelected ? 'text-blue-900' : 'text-neutral-900'
            )}
          >
            {data.label}
          </span>
        </div>
        {isSelected && <Check className='w-4 h-4 text-blue-600' />}
      </div>
    </components.Option>
  );
};

// Custom Control Component
const CustomControl = (props: ControlProps<SelectOption, boolean>) => {
  return <components.Control {...props}>{props.children}</components.Control>;
};

const EnhancedSelect = forwardRef<any, EnhancedSelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select an option...',
      size = 'md',
      variant = 'default',
      error = false,
      helperText,
      label,
      required = false,
      disabled = false,
      isMulti = false,
      isSearchable = true,
      isClearable = true,
      className,
      id,
      name,
      ...props
    },
    ref
  ) => {
    // Size configurations - matching our design system with proper vertical centering
    const sizeConfig = {
      sm: {
        minHeight: '36px', // h-9 (matches Input sm)
        fontSize: '12px', // text-xs (matches Button sm)
        padding: '0 12px' // Only horizontal padding for proper vertical centering
      },
      md: {
        minHeight: '44px', // h-11 (matches Input md and Button lg)
        fontSize: '14px', // text-sm (matches Button md)
        padding: '0 16px' // Only horizontal padding for proper vertical centering
      },
      lg: {
        minHeight: '52px', // h-13 (matches Input lg)
        fontSize: '16px', // text-base (matches Button lg)
        padding: '0 20px' // Only horizontal padding for proper vertical centering
      }
    };

    // Custom styles for react-select
    const customStyles: StylesConfig<SelectOption, boolean> = {
      control: (provided, state) => ({
        ...provided,
        height: sizeConfig[size].minHeight,
        minHeight: sizeConfig[size].minHeight,
        fontSize: sizeConfig[size].fontSize,
        padding: sizeConfig[size].padding,
        display: 'flex',
        alignItems: 'center',
        border: (() => {
          if (error) return '2px solid #ef4444';
          if (state.isFocused) return '2px solid #3b82f6';
          return '2px solid #e5e7eb';
        })(),
        borderRadius: '12px',
        boxShadow: state.isFocused
          ? '0 0 0 3px rgba(59, 130, 246, 0.1)'
          : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        backgroundColor: disabled ? '#f9fafb' : '#ffffff',
        cursor: disabled ? 'not-allowed' : 'pointer',
        '&:hover': {
          borderColor: (() => {
            if (error) return '#ef4444';
            if (state.isFocused) return '#3b82f6';
            return '#d1d5db';
          })(),
          backgroundColor: '#f9fafb'
        }
      }),
      valueContainer: (provided) => ({
        ...provided,
        padding: '0',
        fontSize: sizeConfig[size].fontSize,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flex: '1'
      }),
      input: (provided) => ({
        ...provided,
        margin: '0',
        padding: '0',
        fontSize: sizeConfig[size].fontSize,
        color: '#374151'
      }),
      placeholder: (provided) => ({
        ...provided,
        color: '#9ca3af',
        fontSize: sizeConfig[size].fontSize,
        fontWeight: '500',
        margin: '0',
        padding: '0'
      }),
      singleValue: (provided) => ({
        ...provided,
        color: '#374151',
        fontSize: sizeConfig[size].fontSize,
        fontWeight: '600',
        margin: '0',
        padding: '0'
      }),
      multiValue: (provided) => ({
        ...provided,
        backgroundColor: '#e0f2fe',
        borderRadius: '8px',
        border: '1px solid #bae6fd'
      }),
      multiValueLabel: (provided) => ({
        ...provided,
        color: '#0369a1',
        fontSize: '12px',
        fontWeight: '600',
        padding: '4px 8px'
      }),
      multiValueRemove: (provided) => ({
        ...provided,
        color: '#0369a1',
        '&:hover': {
          backgroundColor: '#bae6fd',
          color: '#0c4a6e'
        }
      }),
      indicatorSeparator: () => ({
        display: 'none'
      }),
      dropdownIndicator: (provided) => ({
        ...provided,
        padding: '8px 12px',
        color: '#6b7280'
      }),
      clearIndicator: (provided) => ({
        ...provided,
        padding: '8px 12px',
        color: '#6b7280',
        '&:hover': {
          color: '#374151'
        }
      }),
      menu: (provided) => ({
        ...provided,
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        boxShadow:
          '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        marginTop: '4px',
        zIndex: 9999
      }),
      menuList: (provided) => ({
        ...provided,
        padding: '8px',
        borderRadius: '12px'
      }),
      option: (provided, state) => ({
        ...provided,
        borderRadius: '8px',
        margin: '2px 0',
        padding: '0',
        backgroundColor: (() => {
          if (state.isSelected) return '#dbeafe';
          if (state.isFocused) return '#f0f9ff';
          return 'transparent';
        })(),
        color: (() => {
          if (state.isSelected) return '#1e40af';
          if (state.isFocused) return '#1e40af';
          return '#374151';
        })(),
        '&:hover': {
          backgroundColor: (() => {
            if (state.isSelected) return '#dbeafe';
            return '#f0f9ff';
          })()
        }
      }),
      noOptionsMessage: (provided) => ({
        ...provided,
        color: '#6b7280',
        fontSize: '14px',
        padding: '16px',
        textAlign: 'center'
      }),
      loadingMessage: (provided) => ({
        ...provided,
        color: '#6b7280',
        fontSize: '14px',
        padding: '16px',
        textAlign: 'center'
      })
    };

    return (
      <div className={cn('space-y-2', className)}>
        {label && (
          <label
            htmlFor={id}
            className='block text-sm font-semibold text-neutral-800 tracking-wide'
          >
            {label}
            {required && (
              <span className='text-red-500 ml-1' aria-label='required'>
                *
              </span>
            )}
          </label>
        )}

        <div className='relative'>
          <Select
            ref={ref}
            id={id}
            name={name}
            options={options}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            isDisabled={disabled}
            isMulti={isMulti}
            isSearchable={isSearchable}
            isClearable={isClearable}
            styles={customStyles}
            components={{
              DropdownIndicator: CustomDropdownIndicator,
              Option: CustomOption,
              Control: CustomControl
            }}
            className='react-select-container'
            classNamePrefix='react-select'
            {...props}
          />
        </div>

        {helperText && (
          <p
            id={id ? `${id}-helper` : undefined}
            className={cn(
              'text-xs font-medium',
              error ? 'text-red-600' : 'text-neutral-500'
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

EnhancedSelect.displayName = 'EnhancedSelect';

export { EnhancedSelect };
