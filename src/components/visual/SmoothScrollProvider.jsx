import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';

function ScrollTriggerBridge() {
  const lenis = useLenis(() => {
    const { ScrollTrigger } = getGsap();
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return undefined;
    const { ScrollTrigger } = getGsap();
    ScrollTrigger.refresh();
    return undefined;
  }, [lenis]);

  return null;
}

export default function SmoothScrollProvider({ children, options, root = true }) {
  const { prefersReducedMotion } = useVisualCapabilities();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root={root}
      options={{
        lerp: 0.08,
        smoothWheel: true,
        ...options,
      }}
    >
      <ScrollTriggerBridge />
      {children}
    </ReactLenis>
  );
}
