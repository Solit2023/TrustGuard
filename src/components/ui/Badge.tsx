'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/helpers';
import { getVerificationStatusColor, getVerificationStatusLabel, getRiskSeverityColor } from '@/lib/utils/helpers';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'verification' | 'risk';
  size?: 'sm' | 'md' | 'lg';
  status?: string;
  severity?: string;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', status, severity, children, ...props }, ref) => {
    const variants = {
      default: 'bg-gray-100 text-gray-800 border-gray-200',
      success: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      warning: 'bg-amber-100 text-amber-800 border-amber-200',
      danger: 'bg-red-100 text-red-800 border-red-200',
      info: 'bg-blue-100 text-blue-800 border-blue-200',
      verification: status ? getVerificationStatusColor(status) : 'bg-gray-100 text-gray-800 border-gray-200',
      risk: severity ? getRiskSeverityColor(severity) : 'bg-blue-100 text-blue-800 border-blue-200',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-xs',
      lg: 'px-3 py-1 text-sm',
    };

    const label = status ? getVerificationStatusLabel(status) : children;

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full border',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {label}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };