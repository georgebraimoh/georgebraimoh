import { Suspense, lazy } from 'react';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import VisualErrorBoundary from './VisualErrorBoundary';

let chunksPatched = false;

/**
 * @shadergradient/react@2.4.20 includes legacy Three.js shader chunks that were
 * removed in Three r170+. Register safe no-op/modern aliases before lazy-loading.
 */
async function ensureLegacyShaderChunks() {
  if (chunksPatched) return;
  const { ShaderChunk } = await import('three');
  const legacyNoOps = [
    'uv2_pars_fragment',
    'uv2_pars_vertex',
    'uv2_vertex',
    'cube_uv_reflection_fragment',
    'transmissionmap_pars_fragment',
    'transmissionmap_fragment',
  ];
  for (const key of legacyNoOps) {
    if (!(key in ShaderChunk)) {
      ShaderChunk[key] = '';
    }
  }
  if (!('encodings_fragment' in ShaderChunk)) {
    ShaderChunk.encodings_fragment = ShaderChunk.colorspace_fragment ?? '';
  }
  chunksPatched = true;
}

const ShaderGradientCanvasImpl = lazy(async () => {
  await ensureLegacyShaderChunks();
  const mod = await import('@shadergradient/react');
  return { default: mod.ShaderGradientCanvas };
});
const ShaderGradientImpl = lazy(async () => {
  await ensureLegacyShaderChunks();
  const mod = await import('@shadergradient/react');
  return { default: mod.ShaderGradient };
});

const PORTFOLIO_SHADER_DEFAULTS = {
  type: 'waterPlane',
  animate: 'on',
  uSpeed: 0.16,
  uStrength: 2.1,
  uDensity: 1.3,
  uFrequency: 3.5,
  color1: '#0D0E12',
  color2: '#2563EB',
  color3: '#FF4A2A',
  brightness: 0.9,
  grain: 'on',
  grainBlending: 0.12,
};

function StaticGradientFallback({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          'radial-gradient(circle at 76% 24%, rgba(37, 99, 235, 0.24), transparent 48%), radial-gradient(circle at 18% 82%, rgba(255, 74, 42, 0.16), transparent 45%)',
      }}
    />
  );
}

export default function LazyShaderGradient({
  className = '',
  enableOnMobile = false,
  gradientProps = {},
  canvasProps = {},
}) {
  const { shouldUseEnhancedVisuals, isMobile } = useVisualCapabilities();
  const canRenderShader = shouldUseEnhancedVisuals && (enableOnMobile || !isMobile);
  const fallback = <StaticGradientFallback className={className} />;

  if (!canRenderShader) {
    return fallback;
  }

  return (
    <VisualErrorBoundary fallback={fallback}>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
        <Suspense fallback={fallback}>
          <ShaderGradientCanvasImpl
            pixelDensity={1}
            pointerEvents="none"
            lazyLoad
            {...canvasProps}
            style={{ width: '100%', height: '100%', ...canvasProps.style }}
          >
            <ShaderGradientImpl {...PORTFOLIO_SHADER_DEFAULTS} {...gradientProps} />
          </ShaderGradientCanvasImpl>
        </Suspense>
      </div>
    </VisualErrorBoundary>
  );
}
