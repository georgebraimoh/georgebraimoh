import { Suspense, lazy } from 'react';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import VisualErrorBoundary from './VisualErrorBoundary';

const FiberCanvas = lazy(() =>
  import('@react-three/fiber').then((mod) => ({ default: mod.Canvas }))
);

/**
 * Lazy-loaded React Three Fiber v9 hero stage for interactive 3D portfolio showcases.
 * Falls back cleanly on mobile, reduced-motion, or environments without WebGL.
 */
export default function LazyHeroStage({
  children,
  fallback = null,
  enableOnMobile = false,
  className = '',
  dpr = [1, 1.75],
  camera = { position: [0, 0, 5], fov: 42 },
  ...canvasProps
}) {
  const { shouldUseEnhancedVisuals, isMobile } = useVisualCapabilities();
  const canRender3D = shouldUseEnhancedVisuals && (enableOnMobile || !isMobile);

  if (!canRender3D) {
    return fallback;
  }

  return (
    <VisualErrorBoundary fallback={fallback}>
      <div className={className}>
        <Suspense fallback={fallback}>
          <FiberCanvas
            dpr={dpr}
            camera={camera}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            {...canvasProps}
          >
            {children}
          </FiberCanvas>
        </Suspense>
      </div>
    </VisualErrorBoundary>
  );
}
