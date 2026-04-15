import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera, Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedShape({ type, position, color, speed = 1, args }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.01 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        {type === 'sphere' && <sphereGeometry args={args} />}
        {type === 'box' && <boxGeometry args={args} />}
        {type === 'torus' && <torusGeometry args={args} />}
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const shapes = useMemo(() => [
    {
      type: 'sphere',
      args: [1, 32, 32], // Sphere
      position: [-4, 2, -2],
      color: '#e5e7eb',
      speed: 0.5,
    },
    {
      type: 'box',
      args: [1.5, 1.5, 1.5], // Box
      position: [4, -1, -3],
      color: '#10b981',
      speed: 0.8,
    },
    {
      type: 'torus',
      args: [0.8, 0.3, 16, 100], // Torus
      position: [0, 3, -4],
      color: '#3b82f6',
      speed: 1.2,
    },
    {
      type: 'sphere',
      args: [0.7, 32, 32], // Small sphere
      position: [-2, -2, -1],
      color: '#e5e7eb',
      speed: 0.3,
    },
    {
      type: 'box',
      args: [1, 1, 1], // Small box
      position: [3, 2, -2],
      color: '#10b981',
      speed: 0.6,
    },
  ], []);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#e5e7eb" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#e5e7eb" />
      <pointLight position={[0, 5, 5]} intensity={0.7} color="#e5e7eb" />
      
      {shapes.map((shape, index) => (
        <AnimatedShape
          key={index}
          type={shape.type}
          args={shape.args}
          position={shape.position}
          color={shape.color}
          speed={shape.speed}
        />
      ))}
      
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

const CanvasScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ background: '#000000' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default CanvasScene;
