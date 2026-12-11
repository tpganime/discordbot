import React, { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';
import type { KineticController, KineticTheme } from '../../lib/kineticLoader';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  fullscreen?: boolean;
  theme?: KineticTheme;
  label?: string;
  sublabel?: string;
  className?: string;
}

const THEME_BACKDROPS: Record<KineticTheme, string> = {
  dark: 'radial-gradient(circle at center, #0e1320 0%, #05070c 100%)',
  dim: 'radial-gradient(circle at center, #383a40 0%, #2b2d31 100%)',
  light: 'radial-gradient(circle at center, #ffffff 0%, #eef2f7 100%)',
};

export const Loader = ({
  size = 'md',
  fullscreen = false,
  theme = 'dark',
  label,
  sublabel,
  className,
}: LoaderProps) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const ctrlRef = useRef<KineticController | null>(null);

  useEffect(() => {
    let active = true;
    const el = hostRef.current;
    if (!el) return;

    import('../../lib/kineticLoader')
      .then(({ mountKineticLoader }) => {
        if (!active || !hostRef.current) return;
        ctrlRef.current = mountKineticLoader(hostRef.current, { theme });
      })
      .catch(() => {});

    return () => {
      active = false;
      ctrlRef.current?.destroy();
      ctrlRef.current = null;
    };
  }, []);

  useEffect(() => {
    ctrlRef.current?.setTheme(theme);
  }, [theme]);

  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-32 h-32',
    lg: 'w-56 h-56',
  };

  if (fullscreen) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label || 'Loading'}
        className={cn(
          'fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden',
          theme === 'light' ? 'text-slate-900' : 'text-white',
          className
        )}
        style={{ background: THEME_BACKDROPS[theme] }}
      >
        <div
          ref={hostRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        {(label || sublabel) && (
          <div className="fixed left-1/2 -translate-x-1/2 bottom-7 sm:bottom-9 z-10 w-full max-w-md text-center px-6 pointer-events-none space-y-1.5">
            {label ? (
              <p className="text-base font-semibold tracking-tight">{label}</p>
            ) : null}
            {sublabel ? (
              <p className="text-xs opacity-60 tracking-wide">{sublabel}</p>
            ) : null}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <div
        ref={hostRef}
        className={cn('relative select-none pointer-events-none overflow-hidden rounded-full', sizes[size])}
        style={{ background: THEME_BACKDROPS[theme] }}
      />
      {label ? (
        <span className="text-xs font-medium tracking-wide text-white/60">{label}</span>
      ) : null}
    </div>
  );
};
