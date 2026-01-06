"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Stars,
} from "@react-three/drei";
import { Mesh } from "three";

export const Experience = () => {
  const meshRef = useRef<Mesh>(null!);

  // Esta función hace que el cubo rote automáticamente cada frame
  useFrame((state, delta) => {
    // 🛡️ Si el cubo aún no existe, no hagas nada
    if (!meshRef.current) return;

    // Rotación
    meshRef.current.rotation.x += delta * 0.5;
    meshRef.current.rotation.y += delta * 0.2;

    // Escala (Respiración)
    const scale = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <OrbitControls makeDefault />

      <Environment preset="sunset" />

      <ambientLight intensity={1.5} />
      <spotLight
        intensity={10}
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
      />
      <pointLight position={[-10, -10, -10]} />

      <mesh ref={meshRef}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.1} />
      </mesh>

      {/* Una sombra para que se vea más profesional */}
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.5}
        scale={10}
        blur={2}
        far={4.5}
      />
    </>
  );
};
