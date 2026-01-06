"use client";
import { Canvas } from "@react-three/fiber";
import { Experience } from "../components/Experience";
export default function Home() {
  return (
    /* h-screen = altura de toda la pantalla, w-full = ancho total */
    <main className="h-screen w-full bg-[#050505]">
      <Canvas camera={{ position: [3, 3, 3], fov: 45 }}>
        {/* Esto pinta el fondo del espacio 3D de negro */}
        <color attach="background" args={["#050505"]} />

        <Experience />
      </Canvas>
    </main>
  );
}
