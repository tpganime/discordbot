import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setVisible(window.scrollY > 320);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const shouldShow = !entry.isIntersecting;
          setVisible((prev) => {
            if (prev && !shouldShow && document.activeElement === btnRef.current) {
              const mainEl = document.querySelector('main') as HTMLElement | null;
              if (mainEl) {
                if (!mainEl.hasAttribute('tabindex')) mainEl.setAttribute('tabindex', '-1');
                mainEl.focus({ preventScroll: true });
              } else {
                btnRef.current?.blur();
              }
            }
            return shouldShow;
          });
        }
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const handleBackToTop = () => {
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div
        ref={sentinelRef}
        className="scroll-sentinel pointer-events-none absolute top-0 left-0 w-px h-[320px] invisible"
        aria-hidden="true"
      />
      <button
        ref={btnRef}
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        title="Back to top"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`back-to-top fixed bottom-6 right-5 sm:right-7 z-[95] w-11 h-11 rounded-full border border-white/20 bg-[#121622]/90 hover:bg-blue-600 text-white shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-xl flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-95 ${
          visible ? 'opacity-100 translate-y-0 visible pointer-events-auto' : 'opacity-0 translate-y-4 invisible pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
};
