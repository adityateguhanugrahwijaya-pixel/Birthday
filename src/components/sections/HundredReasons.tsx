"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Simulating a partial list. In reality, you'd feed it 100 reasons!
const REASONS = [
  "Your beautiful smile",
  "The way you laugh at my dumb jokes",
  "How you care for everyone around you",
  "Your gorgeous eyes that I get lost in",
  "The way you say my name",
  "Your passion and drive",
  "The warmth of your hugs",
  "Because you are my home",
  "How we can talk for hours about nothing",
  "Your cute little habits",
  "The fact that you chose me",
  "Because every day with you is magic"
];

export function HundredReasons() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="relative w-full py-24 px-4 min-h-[80vh] flex flex-col items-center">
      <div className="z-10 text-center mb-16">
        <h2 className="text-4xl md:text-6xl handwriting text-pink-200 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]">
          A Million Reasons...
        </h2>
        <p className="mt-4 text-purple-300">...but here are a few tiny reminders of why I'm hopelessly in love with you.</p>
      </div>

      <div 
        ref={ref}
        className="relative z-10 w-full max-w-6xl flex flex-wrap justify-center gap-4 md:gap-6"
      >
        {REASONS.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ 
              duration: 0.5, 
              delay: idx * 0.1,
              type: "spring",
              bounce: 0.4
            }}
            whileHover={{ y: -10, rotate: Math.random() > 0.5 ? 3 : -3, scale: 1.05 }}
            className="glass-panel px-6 py-4 rounded-xl cursor-default border border-purple-500/20 hover:border-pink-400 group"
          >
            <span className="text-lg md:text-xl text-purple-50 group-hover:text-white transition-colors">
              <span className="text-pink-400 mr-2 opacity-50 text-sm">#{idx + 1}</span>
              {reason}
            </span>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 text-center text-purple-200/50 italic text-sm">
        (Hover over them to feel the love)
      </div>
    </section>
  );
}
