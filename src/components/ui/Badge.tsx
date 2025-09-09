/**
 * @deprecated Use Badge from design-system instead
 * This component is kept for backward compatibility
 */
import React from 'react';
import { Badge as DesignSystemBadge } from '@/design-system/components/data-display/Badge';
import { PatientStatusBadge } from '@/design-system/components/healthcare/PatientStatusBadge';
import type { BadgeProps as DesignSystemBadgeProps } from '@/design-system/components/data-display/Badge';
import type { PatientStatusBadgeProps } from '@/design-system/components/healthcare/PatientStatusBadge';

export interface BadgeProps extends Omit<DesignSystemBadgeProps, 'children'> {
  status?: 'active' | 'inactive' | 'critical' | 'pending' | 'discharged';
  showText?: boolean;
  children?: React.ReactNode;
}

/**
 * @deprecated Use Badge from design-system or PatientStatusBadge for healthcare statuses
 */
const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ status, showText = true, children, ...props }, ref) => {
    // If status is provided, use PatientStatusBadge
    if (status) {
      return (
        <PatientStatusBadge
          ref={ref}
          status={status}
          showLabel={showText}
          showIndicator={!showText}
          variant={showText ? 'default' : 'dot'}
          {...props}
        />
      );
    }

    // Otherwise use the generic Badge
    return (
      <DesignSystemBadge ref={ref} {...props}>
        {children}
      </DesignSystemBadge>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
