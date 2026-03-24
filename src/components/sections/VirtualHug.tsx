"use client";

import { useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import canvasConfetti from "canvas-confetti";

export function VirtualHug() {
  const [hugs, setHugs] = useState(0);
  const controls = useAnimation();
  const bearRef = useRef<HTMLDivElement>(null);

  const triggerHug = () => {
    setHugs((prev) => prev + 1);
    
    // Heart particles
    canvasConfetti({
      particleCount: 15,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#fb7185', '#e11d48'],
      shapes: ['circle'],
      scalar: 1.5,
      zIndex: 100,
      ticks: 100
    });

    // Animate the bear container
    controls.start({
      scale: [1, 1.2, 0.9, 1.1, 1],
      rotate: [0, -5, 5, -2, 0],
      transition: { duration: 0.5 }
    });
  };

  const getMessage = () => {
    if (hugs === 0) return "Squeeze me! I'm your virtual boyfie. 🧸";
    if (hugs < 3) return "Aww! More hugs please! 💕";
    if (hugs < 7) return "You're so warm... I wish I was there holding you right now. 🥺";
    if (hugs < 15) return "Okay, this is getting dangerously cute! 💖";
    return "Unlimited hugs unlocked! I love you so much! 💘✨";
  };

  return (
    <section className="relative w-full py-32 px-4 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="z-10 text-center mb-16">
        <h2 className="text-5xl md:text-7xl handwriting text-purple-200 drop-shadow-[0_0_15px_rgba(192,132,252,0.8)]">
          Infinite Virtual Hugs
        </h2>
        <p className="mt-4 text-pink-200">Drag me, click me, squeeze me!</p>
      </div>

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center">
        {/* The interactive bear/chibi avatar (CSS representation) */}
        <motion.div
          ref={bearRef}
          drag
          dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
          whileDrag={{ scale: 1.1, cursor: "grabbing" }}
          whileHover={{ scale: 1.05 }}
          animate={controls}
          onClick={triggerHug}
          className="relative w-48 h-48 cursor-grab flex items-center justify-center animate-float mb-8 touch-none select-none"
        >
          {/* Glowing Aura */}
          <div className="absolute inset-0 bg-pink-400 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
          
          {/* Stylized Avatar Body */}
          <div className="relative w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full shadow-[0_0_30px_rgba(244,114,182,0.6)] border-4 border-pink-200 flex flex-col items-center justify-center overflow-hidden">
            {/* Cute Face */}
            <div className="flex space-x-6 mt-4">
              <div className="w-3 h-4 bg-purple-900 rounded-full"></div>
              <div className="w-3 h-4 bg-purple-900 rounded-full"></div>
            </div>
            {/* Blush */}
            <div className="flex space-x-12 mt-1 absolute opacity-60">
              <div className="w-4 h-2 bg-pink-500 rounded-full blur-[2px]"></div>
              <div className="w-4 h-2 bg-pink-500 rounded-full blur-[2px]"></div>
            </div>
            {/* Mouth */}
            <div className="w-6 h-3 border-b-4 border-purple-900 rounded-full mt-2"></div>
            
            {/* Little hands */}
            <div className="absolute top-1/2 -left-2 w-6 h-8 bg-purple-300 rounded-full transform -rotate-45"></div>
            <div className="absolute top-1/2 -right-2 w-6 h-8 bg-purple-300 rounded-full transform rotate-45"></div>
          </div>
          
          {/* Heart icon attached to avatar */}
          <motion.div 
            className="absolute -top-4 -right-4 text-4xl hidden sm:block"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            💖
          </motion.div>
        </motion.div>

        {/* Dynamic Message Box */}
        <motion.div 
          key={hugs}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel px-8 py-6 rounded-3xl text-center shadow-lg w-full max-w-sm"
        >
          <p className="text-xl handwriting text-purple-100">{getMessage()}</p>
          <div className="mt-4 text-sm text-pink-300/80 uppercase tracking-widest font-bold">
            Hugs Meter: {hugs}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
