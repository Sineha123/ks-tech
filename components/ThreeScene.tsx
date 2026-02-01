import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Define Three.js intrinsic elements as constants to bypass JSX type checking errors 
// when @react-three/fiber types are not properly recognized in the environment.
// Using capitalized variable names allows them to be used as React components.
const Group = 'group' as any;
const Mesh = 'mesh' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const CylinderGeometry = 'cylinderGeometry' as any;
const PlaneGeometry = 'planeGeometry' as any;
const MeshBasicMaterial = 'meshBasicMaterial' as any;
const SphereGeometry = 'sphereGeometry' as any;
const AmbientLight = 'ambientLight' as any;
const DirectionalLight = 'directionalLight' as any;
const PointLight = 'pointLight' as any;
const SpotLight = 'spotLight' as any;

const LaptopModel = () => {
  const baseRef = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    baseRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
  });

  return (
    <Group ref={baseRef}>
      {/* Base */}
      <Mesh position={[0, -0.1, 0]}>
        <BoxGeometry args={[4, 0.1, 3]} />
        <MeshStandardMaterial color="#e5e7eb" metalness={0.8} roughness={0.1} />
      </Mesh>
      {/* Screen Hinge */}
      <Mesh position={[0, 0, -1.45]}>
        <CylinderGeometry args={[0.08, 0.08, 4, 32]} rotation={[0, 0, Math.PI / 2]} />
        <MeshStandardMaterial color="#9ca3af" />
      </Mesh>
      {/* Screen */}
      <Group position={[0, 1.45, -1.45]} rotation={[-Math.PI / 4, 0, 0]}>
        <Mesh position={[0, 0, 0.05]}>
          <BoxGeometry args={[4, 3, 0.05]} />
          <MeshStandardMaterial color="#d1d5db" metalness={0.5} roughness={0.2} />
        </Mesh>
        {/* Display Content */}
        <Mesh position={[0, 0, 0.1]}>
          <PlaneGeometry args={[3.8, 2.8]} />
          <MeshBasicMaterial color="#ffffff" transparent opacity={0.9}>
             {/* We'd add a texture here if available */}
          </MeshBasicMaterial>
        </Mesh>
      </Group>
      
      {/* Decorative Orbs */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
         <Mesh position={[2.5, 1, 1]}>
            <SphereGeometry args={[0.3, 32, 32]} />
            <MeshDistortMaterial color="#FF5722" distort={0.3} speed={2} />
         </Mesh>
      </Float>
      <Float speed={3} rotationIntensity={1} floatIntensity={1}>
         <Mesh position={[-2.5, 2, -1]}>
            <SphereGeometry args={[0.2, 32, 32]} />
            <MeshDistortMaterial color="#2979FF" distort={0.5} speed={3} />
         </Mesh>
      </Float>
    </Group>
  );
};

export const ThreeScene: React.FC = () => {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={40} />
      {/* Fixed: Replaced lowercase intrinsic tags with capitalized component variables */}
      <AmbientLight intensity={1.5} />
      <DirectionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      <PointLight position={[-10, 5, -5]} intensity={1} color="#FF5722" />
      <SpotLight position={[0, 5, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
      
      <LaptopModel />
      
      <OrbitControls 
        enableZoom={false} 
        maxPolarAngle={Math.PI / 2} 
        minPolarAngle={Math.PI / 4}
      />
    </Canvas>
  );
};