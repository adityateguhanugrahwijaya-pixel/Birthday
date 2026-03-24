"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DREAMS = [
  {
    id: 1,
    title: "Stay togather",
    description:
      "We will stay togather even though when theres a distance",
    x: "20%",
    y: "30%",
  },
  {
    id: 2,
    title: "Excenllent grades",
    description: "We will get excenllent grades",
    x: "70%",
    y: "20%",
  },
  {
    id: 3,
    title: "Getting closer to jesus",
    description: "We will get closer to jesus by praying and worshiping him together",
    x: "50%",
    y: "60%",
  },
  {
    id: 4,
    title: "Write a book or a song together",
    description:"We will write a book or a song together about journey or fictional story",
    x: "80%",
    y: "70%",
  },
];

export function FutureDreams() {
  const [activeDream, setActiveDream] = useState<number | null>(null);

  return (
    <section className="relative w-full py-24 min-h-[90vh] flex flex-col items-center">
      <div className="z-20 text-center mb-8 px-4">
        <h2 className="text-5xl md:text-7xl handwriting text-purple-100 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          Our Constellation
        </h2>
        <p className="mt-2 text-purple-300 tracking-wide">
          Click the stars to reveal our future together.
        </p>
      </div>

      <div className="relative w-full max-w-5xl h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden glass-panel border border-indigo-500/30 mx-4">
        {/* The Starry Night Sky box */}
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-purple-900/40 to-black/80"></div>

        {/* Connection lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
          <motion.polyline
            points="20%,30% 70%,20% 50%,60% 80%,70%"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </svg>

        {DREAMS.map((dream) => (
          <div
            key={dream.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: dream.x, top: dream.y }}
          >
            {/* The clickable star */}
            <motion.button
              onClick={() =>
                setActiveDream(dream.id === activeDream ? null : dream.id)
              }
              whileHover={{ scale: 1.5 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-8 h-8 flex items-center justify-center group focus:outline-none"
            >
              <div className="w-3 h-3 bg-yellow-100 rounded-full shadow-[0_0_20px_4px_rgba(251,191,36,0.8)] animate-pulse-glow z-10" />
              <div className="absolute inset-0 bg-yellow-400 opacity-20 group-hover:opacity-50 blur-md rounded-full transition-opacity" />
            </motion.button>

            {/* Tooltip Content */}
            <AnimatePresence>
              {activeDream === dream.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  className="absolute left-1/2 -translate-x-1/2 mt-6 w-48 md:w-64 bg-indigo-950/90 backdrop-blur-md border border-purple-500/50 p-4 rounded-xl shadow-2xl z-30"
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-x-8 border-x-transparent border-b-8 border-b-indigo-950/90" />
                  <h4 className="text-yellow-300 font-bold mb-2">
                    {dream.title}
                  </h4>
                  <p className="text-purple-100 text-sm leading-relaxed">
                    {dream.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
