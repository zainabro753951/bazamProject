import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

// ─── ANIMATED SPOTLIGHT BEAM ───
function SpotLightBeam() {
  const beamRef = useRef();
  useFrame((state) => {
    if (beamRef.current) {
      beamRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      beamRef.current.material.opacity = 0.03 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    }
  });
  return (
    <mesh ref={beamRef} position={[0, 5, -1]} rotation={[0.3, 0, 0]}>
      <planeGeometry args={[8, 20]} />
      <meshBasicMaterial color="#8B5E3C" transparent opacity={0.05} side={2} />
    </mesh>
  );
}

export default SpotLightBeam;
