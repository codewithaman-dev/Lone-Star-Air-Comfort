import { useEffect, useRef, useState } from 'react';

function shouldSkipReveal() {
  if (typeof window === 'undefined') return true;
  if (typeof window.IntersectionObserver !== 'function') return true;
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return true;
  }
  return false;
}

/**
 * Observes an element and sets isVisible = true once it enters the viewport.
 * Keeps content immediately visible when IntersectionObserver is unavailable
 * or when prefers-reduced-motion is enabled.
 */
export function useInView(options = {}) {
  const { threshold = 0.18, rootMargin = '0px 0px -48px 0px', once = true } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(shouldSkipReveal);

  useEffect(() => {
    if (isVisible) return;

    const element = ref.current;
    if (!element || shouldSkipReveal()) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isVisible, threshold, rootMargin, once]);

  return [ref, isVisible];
}
