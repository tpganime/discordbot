import React from 'react';
import { cn } from '../../lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export const Loader = ({ size = 'md', label, className }: LoaderProps) => {
  const sizes = {
    sm: 'w-9 h-9',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <div className={cn('relative select-none pointer-events-none flex items-center justify-center', sizes[size])}>
        <picture className="w-full h-full flex items-center justify-center">
          <source srcSet="/orb-loader.webp" type="image/webp" />
          <img
            src="/orb-loader-dark.gif"
            alt={label || 'Loading'}
            className="w-full h-full object-contain"
            loading="eager"
            decoding="async"
          />
        </picture>
      </div>
      {label ? (
        <span className="text-xs font-medium tracking-wide text-white/60">{label}</span>
      ) : null}
    </div>
  );
};
