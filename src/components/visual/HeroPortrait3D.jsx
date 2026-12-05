/* eslint-disable react/no-unknown-property */
import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import portraitImg from '@/assets/images/main.jpeg';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dist = distance(uv, uPointer * 0.5 + 0.5);
    float ripple = sin(dist * 14.0 - uTime * 3.4) * exp(-dist * 2.5) * 0.09 * uHover;
    float idleWave = sin(uv.x * 4.5 + uTime * 1.4) * cos(uv.y * 4.0 + uTime * 1.1) * 0.024;

    float displacement = ripple + idleWave;
    pos.z += displacement;
    vWave = displacement;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    vec2 distortedUv = vUv + vec2(vWave * 0.16, vWave * 0.12);
    distortedUv = clamp(distortedUv, 0.002, 0.998);

    float shift = (0.004 * uHover) + abs(vWave) * 0.055;
    float r = texture2D(uTexture, clamp(distortedUv + vec2(shift, 0.0), 0.002, 0.998)).r;
    float g = texture2D(uTexture, distortedUv).g;
    float b = texture2D(uTexture, clamp(distortedUv - vec2(shift, 0.0), 0.002, 0.998)).b;

    vec3 color = vec3(r, g, b);

    float glowDist = distance(vUv, uPointer * 0.5 + 0.5);
    float sheen = smoothstep(0.55, 0.0, glowDist) * 0.1 * uHover;
    color += vec3(0.23, 0.51, 0.96) * sheen;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function PortraitWorld3D() {
  const groupRef = useRef(null);
  const materialRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const hoveredRef = useRef(false);
  const texture = useLoader(THREE.TextureLoader, portraitImg);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [texture]
  );

  useFrame((state, delta) => {
    const { pointer, clock } = state;
    const t = clock.getElapsedTime();

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uHover.value,
        hoveredRef.current ? 1.0 : 0.3,
        delta * 5
      );
      materialRef.current.uniforms.uPointer.value.lerp(pointer, delta * 6);
    }

    if (groupRef.current) {
      const targetRotY = pointer.x * 0.28 + Math.sin(t * 0.65) * 0.045;
      const targetRotX = -pointer.y * 0.2 + Math.cos(t * 0.55) * 0.035;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 4.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 4.2
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.2;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.12;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.25;
      innerRingRef.current.rotation.z = -Math.PI / 5;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.45}>
        {/* Interactive liquid-wave portrait plane */}
        <mesh
          onPointerOver={() => {
            hoveredRef.current = true;
          }}
          onPointerOut={() => {
            hoveredRef.current = false;
          }}
        >
          <planeGeometry args={[2.05, 2.15, 48, 48]} />
          <shaderMaterial
            ref={materialRef}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
          />
        </mesh>

        {/* Brutalist structural backing card */}
        <mesh position={[0.06, -0.06, -0.05]}>
          <planeGeometry args={[2.08, 2.18]} />
          <meshStandardMaterial color="#2563EB" roughness={0.3} metalness={0.6} />
        </mesh>

        {/* Orbital 3D rings framing the portrait */}
        <mesh ref={outerRingRef} position={[0, 0, -0.1]}>
          <torusGeometry args={[1.62, 0.014, 16, 120]} />
          <meshStandardMaterial color="#F4F1EA" roughness={0.3} metalness={0.8} transparent opacity={0.55} />
        </mesh>

        <mesh ref={innerRingRef} position={[0, 0, -0.08]}>
          <torusGeometry args={[1.42, 0.011, 16, 100]} />
          <meshStandardMaterial color="#60A5FA" roughness={0.25} metalness={0.9} transparent opacity={0.5} />
        </mesh>

        {/* Contrasting vermilion satellite */}
        <mesh position={[1.32, 0.95, 0.18]} scale={0.14}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color="#FF4A2A"
            emissive="#FF4A2A"
            emissiveIntensity={0.55}
            roughness={0.25}
            metalness={0.3}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroPortrait3D() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#F4F1EA" />
      <pointLight position={[-4, -3, 3]} intensity={3.0} color="#3B82F6" />
      <pointLight position={[3, -2, -2]} intensity={2.4} color="#FF4A2A" />
      <PortraitWorld3D />
    </>
  );
}
