"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Stage } from '@react-three/drei';
import * as THREE from 'three';

// A simple fallback 3D model since we don't have actual .glb files
function DiamondShape(props: any) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh {...props} ref={meshRef}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial 
        color="#ffffff" 
        metalness={0.9} 
        roughness={0.1}
        envMapIntensity={2}
        transparent={true}
        opacity={0.9}
        wireframe={false}
      />
    </mesh>
  );
}

function RingShape(props: any) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.5;
    meshRef.current.rotation.x = Math.PI / 4;
  });

  return (
    <mesh {...props} ref={meshRef}>
      <torusGeometry args={[1, 0.15, 16, 100]} />
      <meshStandardMaterial 
        color="#FFD700" 
        metalness={1} 
        roughness={0.15}
        envMapIntensity={2}
      />
    </mesh>
  );
}

export default function Product3DViewer({ type }: { type: 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets' }) {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px] bg-zinc-50 relative cursor-grab active:cursor-grabbing group">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <Stage preset="soft" intensity={0.5} environment="city">
          {type === 'Rings' ? <RingShape /> : <DiamondShape />}
        </Stage>
        <OrbitControls 
          enablePan={false}
          enableZoom={true}
          autoRotate={true}
          autoRotateSpeed={1}
          minDistance={2}
          maxDistance={8}
        />
        <Environment preset="city" />
      </Canvas>
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="bg-white/80 backdrop-blur-sm text-xs py-1 px-3 rounded-full text-zinc-600 shadow-sm border border-zinc-200">
          Drag to rotate • Scroll to zoom
        </span>
      </div>
    </div>
  );
}
