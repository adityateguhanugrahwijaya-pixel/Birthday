"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import * as THREE from "three";

// A floating magical orb
function MagicalOrb({ position, color, distort }: { position: [number, number, number], color: string, distort: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(t + position[0]) * 0.5;
    meshRef.current.position.x = position[0] + Math.cos(t + position[2]) * 0.2;
  });

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
      <MeshDistortMaterial
        color={color}
        envMapIntensity={0.5}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.4}
        roughness={0.2}
        distort={distort}
        speed={2}
      />
    </Sphere>
  );
}

// Ensure Canvas isn't blocking clicks by using pointerevents-none on canvas container and raycaster settings
function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#e0bbe4" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#c084fc" />
      
      {/* Floating Orbs mapping */}
      <MagicalOrb position={[-3, 1, -2]} color="#c084fc" distort={0.4} />
      <MagicalOrb position={[3, -2, -3]} color="#a78bfa" distort={0.3} />
      <MagicalOrb position={[-2, -3, -1]} color="#f472b6" distort={0.5} />
      <MagicalOrb position={[4, 2, -4]} color="#6b46c1" distort={0.3} />

      <Sparkles count={50} scale={10} size={2} speed={0.4} opacity={0.5} color="#fbbf24" />
    </>
  );
}

export function HeroLanding({ onEnter }: { onEnter: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = () => {
    // Fire rich purple confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#6B46C1', '#A78BFA', '#C084FC', '#E0BBE4', '#FBBF24']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#6B46C1', '#A78BFA', '#C084FC', '#E0BBE4', '#FBBF24']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
    onEnter();
  };

  if (!mounted) return null;

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* 3D Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <Scene />
        </Canvas>
      </div>

      {/* Hero Content */}
      <div className="z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.8)] filter">
            Happy Birthday,
          </h1>
          <h2 className="text-6xl md:text-8xl lg:text-9xl handwriting mt-4 text-white drop-shadow-[0_0_20px_rgba(251,191,36,0.6)] animate-pulse-glow">
            {"Joyce Michaela My love" } 💜
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 text-lg md:text-xl text-purple-200 glass-panel px-6 py-3 rounded-full max-w-lg"
        >
          A universe of love created just for you.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(251,191,36,0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEnter}
          className="mt-12 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full text-white font-bold text-xl tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(192,132,252,0.6)] border border-purple-300/50"
        >
          Enter Your Magical World ✨
        </motion.button>
      </div>
    </section>
  );
}
