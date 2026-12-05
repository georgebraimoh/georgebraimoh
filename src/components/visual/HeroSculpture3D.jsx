/* eslint-disable react/no-unknown-property */
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Interactive 3D liquid-cobalt centerpiece for the Hero stage.
 * Uses declarative lights only (zero external HDR fetches) so it loads reliably
 * in every environment and tracks subtle pointer inertia.
 */
function LiquidSculptureMesh() {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame((state, delta) => {
    const { pointer, clock } = state;
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.55 + t * 0.16,
        delta * 3.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.35,
        delta * 3.2
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.22;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.3;
      innerRingRef.current.rotation.z = -Math.PI / 4;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.65}>
        {/* Liquid metallic cobalt core */}
        <mesh ref={coreRef} scale={1.32}>
          <icosahedronGeometry args={[1, 20]} />
          <MeshDistortMaterial
            color="#2563EB"
            emissive="#102A6B"
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.82}
            distort={0.42}
            speed={2.1}
          />
        </mesh>

        {/* Contrasting vermilion accent satellite */}
        <mesh position={[1.55, 0.72, 0.35]} scale={0.22}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color="#FF4A2A"
            emissive="#FF4A2A"
            emissiveIntensity={0.55}
            roughness={0.25}
            metalness={0.3}
          />
        </mesh>

        {/* Brutalist hairline orbital rings */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.05, 0.016, 16, 120]} />
          <meshStandardMaterial color="#F4F1EA" roughness={0.3} metalness={0.8} transparent opacity={0.65} />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.72, 0.012, 16, 100]} />
          <meshStandardMaterial color="#60A5FA" roughness={0.25} metalness={0.9} transparent opacity={0.55} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroSculpture3D() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 4]} intensity={2.4} color="#F4F1EA" />
      <pointLight position={[-4, -3, 3]} intensity={3.2} color="#3B82F6" />
      <pointLight position={[3, -2, -2]} intensity={2.6} color="#FF4A2A" />
      <LiquidSculptureMesh />
    </>
  );
}
