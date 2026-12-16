export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Smoothly scrolls to a section by ID or hash while respecting prefers-reduced-motion.
 */
export function scrollToSection(targetOrHash) {
  if (typeof document === 'undefined' || !targetOrHash) return false;
  const targetId = targetOrHash.replace(/^#/, '');
  const target = document.getElementById(targetId);
  if (!target) return false;

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  return true;
}
