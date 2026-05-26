import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

// ─── 3D LUXURY BACKGROUND ───
function LuxuryStageBackground() {
  const groupRef = useRef();
  const particlesRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.02;
    }
  });

  const particles = useMemo(() => {
    const temp = [];

    for (let i = 0; i < 200; i++) {
      temp.push([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
      ]);
    }

    return temp;
  }, []);

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <Sphere args={[2, 64, 64]} position={[-2.5, 0.5, -3]}>
          <MeshDistortMaterial
            color="#1a0e05"
            distort={0.35}
            speed={1.5}
            roughness={0.1}
            metalness={0.9}
            emissive="#3f200e"
            emissiveIntensity={0.15}
          />
        </Sphere>
      </Float>
      <Float speed={0.8} rotationIntensity={0.5} floatIntensity={0.4}>
        <Sphere args={[1.8, 48, 48]} position={[3, -0.5, -4]}>
          <meshStandardMaterial color="#0f0803" wireframe roughness={0.2} metalness={0.8} />
        </Sphere>
      </Float>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.7}>
        <Sphere args={[1, 32, 32]} position={[0, 2.5, -2]}>
          <meshStandardMaterial
            color="#8B5E3C"
            transparent
            opacity={0.25}
            emissive="#8B5E3C"
            emissiveIntensity={0.6}
          />
        </Sphere>
      </Float>

      <group ref={particlesRef}>
        {particles.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#8B5E3C' : i % 3 === 1 ? '#C4A882' : '#D4A574'}
              emissive={i % 3 === 0 ? '#8B5E3C' : i % 3 === 1 ? '#C4A882' : '#D4A574'}
              emissiveIntensity={0.8}
              transparent
              opacity={0.6}
            />
          </mesh>
        ))}
      </group>

      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#C4A882" />
      <pointLight position={[-4, 3, 2]} intensity={2.5} color="#8B5E3C" />
      <pointLight position={[4, -2, 3]} intensity={1.5} color="#6B4226" />
      <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={2} color="#D4A574" />
    </group>
  );
}

export default LuxuryStageBackground;
