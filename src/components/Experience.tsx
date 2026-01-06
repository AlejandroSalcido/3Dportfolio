"use client";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  MeshDistortMaterial,
} from "@react-three/drei";
import { Mesh } from "three";

export const Experience = () => {
  const meshRef = useRef<Mesh>(null!);
  const [hovered, setHover] = useState(false);

  // Esta función hace que el cubo rote automáticamente cada frame
  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.5;
    meshRef.current.rotation.y += delta * 0.2;
  });

  return (
    <>
      <OrbitControls makeDefault />

      <ambientLight intensity={0.7} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
      <pointLight position={[-10, -10, -10]} />

      <mesh
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.2 : 1} // Crece un poco al pasar el mouse
      >
        <boxGeometry args={[1, 1, 1]} />
        {/* Cambiamos el color según si el mouse está encima o no */}
        <meshStandardMaterial color={hovered ? "#ff3366" : "royalblue"} />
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
