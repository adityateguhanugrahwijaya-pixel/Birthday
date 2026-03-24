"use client";

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeroLanding } from "@/components/sections/HeroLanding";
import { FlowerGarden } from "@/components/sections/FlowerGarden";
import { SweetMemories } from "@/components/sections/SweetMemories";
import { HundredReasons } from "@/components/sections/HundredReasons";
import { LoveQuiz } from "@/components/sections/LoveQuiz";
import { VirtualHug } from "@/components/sections/VirtualHug";
import { FutureDreams } from "@/components/sections/FutureDreams";
import { FinalGift } from "@/components/sections/FinalGift";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Home() {
  const [activeStage, setActiveStage] = useState(0);
  const [gardenFinished, setGardenFinished] = useState(false);

  // Array of your components in order
  const stages = [
    <HeroLanding key="hero" onEnter={() => setActiveStage(1)} />,
    <FlowerGarden key="flower" onComplete={() => setGardenFinished(true)} />,
    <SweetMemories key="memories" />,
    <HundredReasons key="reasons" />,
    <LoveQuiz key="quiz" />,
    <VirtualHug key="hug" />,
    <FutureDreams key="dreams" />,
    <FinalGift key="gift" />
  ];

  const goNext = () => {
    // Block progression if they are on FlowerGarden and haven't collected all flowers
    if (activeStage === 1 && !gardenFinished) return;
    
    if (activeStage < stages.length - 1) setActiveStage(activeStage + 1);
  };

  const goPrev = () => {
    if (activeStage > 1) setActiveStage(activeStage - 1); // allow back, but don't go back to hero landing
  };

  return (
    <div className="flex flex-col w-full h-screen overflow-hidden">
      
      {/* Dynamic Slide Rendering */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeStage}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="flex-grow w-full h-full relative"
        >
          {stages[activeStage]}
        </motion.div>
      </AnimatePresence>

      {/* Global Bottom Navigation Area (Only shows after Hero) */}
      {activeStage > 0 && (
        <div className="fixed bottom-6 w-full flex flex-col items-center justify-center pointer-events-none z-50">
          
          {/* Helper msg for the locked Garden */}
          <AnimatePresence>
            {activeStage === 1 && !gardenFinished && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-2 px-4 py-1.5 bg-purple-900/80 backdrop-blur-md text-pink-300 text-xs sm:text-sm rounded-full font-medium tracking-wide shadow-lg border border-purple-500/30"
              >
                Find and read all memories in the garden to unlock the next stage ✨
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-center gap-6 pointer-events-auto">
            <button 
              onClick={goPrev} 
              disabled={activeStage === 1}
              className={`p-4 rounded-full glass-panel transition-all ${activeStage === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 hover:bg-white/20 shadow-[0_0_15px_rgba(192,132,252,0.4)]'}`}
            >
              <ChevronUp className="w-6 h-6 text-white" />
            </button>
            <button 
              onClick={goNext}
              disabled={activeStage === stages.length - 1 || (activeStage === 1 && !gardenFinished)}
              className={`p-4 rounded-full glass-panel transition-all ${
                (activeStage === stages.length - 1 || (activeStage === 1 && !gardenFinished)) 
                  ? 'opacity-30 cursor-not-allowed bg-gray-900/50' 
                  : 'hover:scale-110 hover:bg-white/20 shadow-[0_0_15px_rgba(192,132,252,0.8)]'
              }`}
            >
              <ChevronDown className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
