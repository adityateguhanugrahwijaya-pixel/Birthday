"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function ScrollVines() {
  const { scrollYProgress } = useScroll();
  
  // As the user scrolls down, the vines "grow" (their height extends)
  const vineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <>
      {/* Left Vine */}
      <motion.div 
        className="fixed top-0 left-0 w-8 z-20 pointer-events-none drop-shadow-[0_0_10px_rgba(244,114,182,0.6)]"
        style={{ height: vineHeight, opacity }}
      >
        <div className="absolute top-0 bottom-0 left-2 w-1 bg-gradient-to-b from-green-300 via-green-500 to-green-700 opacity-60 rounded-full h-full">
          {/* Decorative leaves/flowers that appear along the vine using CSS */}
          <div className="w-5 h-5 absolute top-[10%] -left-3 rounded-full bg-pink-400 opacity-80 backdrop-blur-sm animate-pulse"></div>
          <div className="w-4 h-4 absolute top-[30%] left-2 rounded-full bg-purple-400 opacity-80 backdrop-blur-sm shadow-[0_0_10px_rgba(192,132,252,0.8)]"></div>
          <div className="w-6 h-6 absolute top-[60%] -left-4 rounded-full bg-pink-500 opacity-80 backdrop-blur-sm"></div>
          <div className="w-4 h-4 absolute top-[85%] left-3 rounded-full bg-purple-500 opacity-80 backdrop-blur-sm animate-pulse-glow"></div>
        </div>
      </motion.div>

      {/* Right Vine */}
      <motion.div 
        className="fixed top-0 right-0 w-8 z-20 pointer-events-none drop-shadow-[0_0_10px_rgba(244,114,182,0.6)]"
        style={{ height: vineHeight, opacity }}
      >
        <div className="absolute top-0 bottom-0 right-2 w-1 bg-gradient-to-b from-green-300 via-green-500 to-green-700 opacity-60 rounded-full h-full">
          {/* Decorative leaves/flowers that appear along the vine using CSS */}
          <div className="w-4 h-4 absolute top-[15%] right-2 rounded-full bg-purple-500 opacity-80 backdrop-blur-sm animate-pulse-glow"></div>
          <div className="w-6 h-6 absolute top-[45%] -right-4 rounded-full bg-pink-400 opacity-80 backdrop-blur-sm"></div>
          <div className="w-5 h-5 absolute top-[75%] right-3 rounded-full bg-purple-400 opacity-80 backdrop-blur-sm shadow-[0_0_10px_rgba(192,132,252,0.8)]"></div>
          <div className="w-4 h-4 absolute top-[95%] -right-2 rounded-full bg-pink-500 opacity-80 backdrop-blur-sm animate-pulse"></div>
        </div>
      </motion.div>
    </>
  );
}
