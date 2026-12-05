import { useEffect, useState } from 'react';

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function readSnapshot() {
  if (typeof window === 'undefined') {
    return {
      prefersReducedMotion: false,
      isMobile: false,
      saveData: false,
      supportsWebGL: false,
      shouldUseEnhancedVisuals: false,
    };
  }

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const isNarrowViewport = window.innerWidth < 768;
  const isMobile = isCoarsePointer || isNarrowViewport;
  const saveData = Boolean(navigator.connection?.saveData);
  const supportsWebGL = detectWebGLSupport();

  return {
    prefersReducedMotion,
    isMobile,
    saveData,
    supportsWebGL,
    shouldUseEnhancedVisuals: !prefersReducedMotion && !saveData && supportsWebGL,
  };
}

export function useVisualCapabilities() {
  const [capabilities, setCapabilities] = useState(readSnapshot);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia?.('(pointer: coarse)');
    const refresh = () => setCapabilities(readSnapshot());

    motionQuery?.addEventListener?.('change', refresh);
    pointerQuery?.addEventListener?.('change', refresh);
    window.addEventListener('resize', refresh, { passive: true });

    return () => {
      motionQuery?.removeEventListener?.('change', refresh);
      pointerQuery?.removeEventListener?.('change', refresh);
      window.removeEventListener('resize', refresh);
    };
  }, []);

  return capabilities;
}
