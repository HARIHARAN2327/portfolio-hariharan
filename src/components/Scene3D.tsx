import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useThemeStore } from '@/store/themeStore';

const AnimatedSphere = ({ position, color }: { position: [number, number, number]; color: string }) => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[0.5, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

export const Scene3D = () => {
  const { theme } = useThemeStore();

  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={theme === 'dark' ? 0.3 : 0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={theme === 'dark' ? 1 : 0.8}
          color={theme === 'dark' ? '#06b6d4' : '#14b8a6'}
        />
        <pointLight
          position={[-10, -10, -5]}
          intensity={theme === 'dark' ? 2 : 1}
          color={theme === 'dark' ? '#a855f7' : '#3b82f6'}
        />
        
        <AnimatedSphere
          position={[2, 1, 0]}
          color={theme === 'dark' ? '#06b6d4' : '#14b8a6'}
        />
        <AnimatedSphere
          position={[-2, -1, 0]}
          color={theme === 'dark' ? '#a855f7' : '#3b82f6'}
        />
        <AnimatedSphere
          position={[0, 2, -1]}
          color={theme === 'dark' ? '#7c3aed' : '#ec4899'}
        />
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};
