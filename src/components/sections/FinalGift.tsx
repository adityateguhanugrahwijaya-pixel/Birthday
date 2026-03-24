"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import canvasConfetti from "canvas-confetti";

export function FinalGift() {
  const [isOpen, setIsOpen] = useState(false);

  const openGift = () => {
    setIsOpen(true);
    canvasConfetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#fbbf24', '#f472b6', '#c084fc', '#ffffff']
    });
  };

  return (
    <section className="relative w-full py-40 px-4 flex flex-col items-center justify-center min-h-screen">
      
      {!isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center z-10"
        >
          <h2 className="text-3xl md:text-5xl text-purple-200 mb-12">There's one last thing...</h2>
          
          <motion.button
            onClick={openGift}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(251,191,36,0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-12 py-6 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full text-white text-2xl font-bold tracking-widest overflow-hidden transition-all duration-500 shadow-[0_0_20px_rgba(251,191,36,0.5)] border border-yellow-200"
          >
            <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors"></div>
            <span className="relative z-10 flex items-center justify-center gap-4">
              🎁 OPEN YOUR FINAL GIFT 🎁
            </span>
          </motion.button>
        </motion.div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", damping: 15, delay: 0.2 }}
              className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden glass-panel border border-pink-500 shadow-[0_0_50px_rgba(244,114,182,0.4)] flex items-center justify-center bg-purple-950"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-6 text-white text-2xl z-20 hover:text-pink-400 transition-colors bg-black/40 w-10 h-10 rounded-full"
              >
                ✕
              </button>

              {/* Placeholder for real video */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
                <h3 className="text-4xl md:text-6xl handwriting text-yellow-300 drop-shadow-[0_0_15px_rgba(251,191,36,1)] mb-6">
                  Happy Birthday, My Princess!
                </h3>
                <div className="w-full max-w-md mx-auto my-6">
                  <div className="bg-purple-900/50 p-6 rounded-3xl border border-pink-400/30 shadow-[0_0_30px_rgba(244,114,182,0.2)] flex flex-col items-center gap-4">
                    <p className="text-pink-200 text-lg md:text-xl font-medium tracking-wide">
                      He send you some voice note!!!
                    </p>
                    <audio 
                      src="/media/voice.m4a" 
                      controls 
                      autoPlay 
                      loop
                      className="w-full rounded-full shadow-lg h-12 outline-none"
                      onPlay={() => window.dispatchEvent(new Event("pause-bg-music"))}
                    />
                    <p className="text-pink-300/80 text-sm italic">yess he wish you the best. he love you so much he doesn't want you to be sad!!! </p>
                  </div>
                </div>
                <div className="mt-8 text-6xl animate-bounce">💌</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
