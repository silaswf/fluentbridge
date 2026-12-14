/**
 * @file src/components/common/SurfaceCard.tsx
 * @description Cartão de superfície semântico com suporte nativo a Light Mode e Dark Mode (UX-20).
 * @exports SurfaceCard, SurfaceCardProps
 */
import type { HTMLAttributes, ReactNode } from 'react';

export interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
}

const PADDING_CLASSES: Record<NonNullable<SurfaceCardProps['padding']>, string> = {
  sm: 'p-3.5',
  md: 'p-5',
  lg: 'p-6',
};

export function SurfaceCard({
  children,
  padding = 'md',
  className = '',
  ...rest
}: SurfaceCardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-700 dark:bg-slate-900 ${PADDING_CLASSES[padding]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
