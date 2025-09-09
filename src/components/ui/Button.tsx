/**
 * @deprecated Use Button from design-system instead
 * This component is kept for backward compatibility
 */
import React from 'react';
import { Button as DesignSystemButton } from '@/design-system/components/forms/Button';
import type { ButtonProps as DesignSystemButtonProps } from '@/design-system/components/forms/Button';

export type ButtonProps = DesignSystemButtonProps;

/**
 * @deprecated Use Button from design-system instead
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    return <DesignSystemButton ref={ref} {...props} />;
  }
);

Button.displayName = 'Button';

export { Button };
