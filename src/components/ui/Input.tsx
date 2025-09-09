/**
 * @deprecated Use Input from design-system instead
 * This component is kept for backward compatibility
 */
import React from 'react';
import { Input as DesignSystemInput } from '@/design-system/components/forms/Input';
import type { InputProps as DesignSystemInputProps } from '@/design-system/components/forms/Input';

export type InputProps = DesignSystemInputProps;

/**
 * @deprecated Use Input from design-system instead
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  return <DesignSystemInput ref={ref} {...props} />;
});

Input.displayName = 'Input';

export { Input };
