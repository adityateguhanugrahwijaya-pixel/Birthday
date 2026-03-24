"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Notes from the user
const LOVE_NOTES = [
  "Hey Joyce!!!!!!!!!!! 🎂💥 Today is finally your birthday and I'm losing my mind over here because it's all about my girl. The one who’s got me completely hooked. Love you like crazy, baby.",

  "You’re the reason I grin at my phone like an idiot every time your name lights up the screen. No one else comes close to doing that to me.",

  "Every text or call from you just hits different. makes the whole day feel better in seconds. That’s your power, and I’m fully under it.",

  "You make me laugh harder, think deeper, feel more alive than anyone ever has. Thank you for being that real with me every single time.",

  "Pretty girl 😏 I can’t stop thinking about you today, sending all these because I want your phone buzzing with me. Planning how to spoil you even more when we’re together again.",

  "Joyce, you push me to level up without even trying. The laughs, the deep talks, the way you just get me. that shit is rare and I’m damn proud you’re mine.",

  "You’re straight up my favorite person. Today we celebrate you turning another year more perfect, but every day after this I’m locked in for us. Forever with you ♡"
];

type FlowerData = {
  id: string;
  x: number;
  y: number;
  noteIndex: number;
  scale: number;
};

export function FlowerGarden({ onComplete }: { onComplete?: () => void }) {
  const [flowers, setFlowers] = useState<FlowerData[]>([]);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [viewedNotes, setViewedNotes] = useState<Set<number>>(new Set());

  const handleGardenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent clicking if a note is open
    if (activeNote) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setFlowers(prev => {
      if (prev.length >= LOVE_NOTES.length) return prev;
      
      const newFlower: FlowerData = {
        id: `flower-${Date.now()}-${prev.length}`, // added index to ensure unique ID
        x,
        y,
        noteIndex: prev.length,
        scale: Math.random() * 0.4 + 0.8, // subtle size variation
      };
      return [...prev, newFlower];
    });
  };

  const openNote = (e: React.MouseEvent, noteIndex: number) => {
    e.stopPropagation();
    setActiveNote(LOVE_NOTES[noteIndex]);

    const newViewed = new Set(viewedNotes);
    newViewed.add(noteIndex);
    setViewedNotes(newViewed);

    if (newViewed.size === LOVE_NOTES.length && onComplete) {
      onComplete();
    }
  };

  return (
    <section className="relative w-full min-h-screen py-20 px-8 flex flex-col items-center justify-center">
      <div className="absolute top-10 text-center z-10 pointer-events-none">
        <h2 className="text-5xl md:text-6xl handwriting text-purple-200 drop-shadow-md">
          Plant a Memory
        </h2>
        <p className="mt-4 text-purple-300 font-medium">Click to grow flowers and read the hidden notes: ({viewedNotes.size}/{LOVE_NOTES.length} found)</p>
      </div>

      {/* Interactive Garden Area with Hills */}
      <div 
        className="w-full max-w-6xl h-[60vh] mt-24 relative cursor-crosshair rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-[0_0_40px_rgba(167,139,250,0.2)] bg-gradient-to-b from-purple-900/40 to-indigo-900/60"
        onClick={handleGardenClick}
      >
        {/* Sky/Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-pink-500/20 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Enhanced CSS Hills Graphic element mapping */}
        <div className="absolute bottom-0 left-0 w-full h-[60%] pointer-events-none overflow-hidden">
          {/* Back Hill */}
          <div className="absolute -bottom-20 -left-[10%] w-[70%] h-[120%] bg-gradient-to-t from-green-900 via-emerald-800 to-emerald-600 rounded-[100%] shadow-[inset_0_20px_40px_rgba(134,239,172,0.1)] opacity-80 border-t border-emerald-400/20"></div>
          {/* Middle Hill */}
          <div className="absolute -bottom-32 -right-[10%] w-[80%] h-[140%] bg-gradient-to-t from-green-950 via-teal-800 to-emerald-500 rounded-[100%] shadow-[inset_0_20px_40px_rgba(134,239,172,0.2)] opacity-90 border-t border-teal-300/30"></div>
          {/* Front Hill */}
          <div className="absolute -bottom-40 left-[10%] w-[100%] h-[150%] bg-gradient-to-t from-green-950 via-emerald-900 to-green-500 rounded-[100%] shadow-[inset_0_30px_50px_rgba(255,255,255,0.2)] z-0 border-t border-green-400/40 font-mono"></div>
          
          {/* CSS Grass Blades (Decorative) */}
          <div className="absolute bottom-[20%] left-[20%] w-1 h-6 bg-green-400 rounded-full rotate-12 blur-[0.5px]"></div>
          <div className="absolute bottom-[22%] left-[22%] w-1 h-4 bg-emerald-400 rounded-full -rotate-12 blur-[0.5px]"></div>
          <div className="absolute bottom-[10%] left-[50%] w-1.5 h-8 bg-green-300 rounded-full rotate-[15deg] blur-[1px]"></div>
          <div className="absolute bottom-[12%] left-[52%] w-1 h-6 bg-teal-400 rounded-full -rotate-[10deg] blur-[0.5px]"></div>
          <div className="absolute bottom-[30%] right-[30%] w-1 h-5 bg-emerald-300 rounded-full rotate-[20deg] blur-[0.5px]"></div>
          
          {/* Magical sparkles & glowing mushrooms */}
          <div className="absolute bottom-[20%] left-[30%] w-3 h-3 bg-yellow-200 rounded-full blur-[2px] animate-pulse-glow shadow-[0_0_15px_rgba(253,224,71,0.8)]"></div>
          <div className="absolute bottom-[25%] left-[31%] w-1 h-2 bg-yellow-100 rounded-t-full opacity-80"></div>
          
          <div className="absolute bottom-[40%] right-[25%] w-4 h-4 bg-pink-300 rounded-full blur-[2px] animate-pulse shadow-[0_0_15px_rgba(244,114,182,0.8)]"></div>
          <div className="absolute bottom-[42%] right-[25.5%] w-1 h-3 bg-pink-100 rounded-t-full opacity-80"></div>

          <div className="absolute bottom-[15%] left-[60%] w-2 h-2 bg-purple-300 rounded-full blur-[1px] animate-pulse-glow shadow-[0_0_10px_rgba(216,180,254,0.8)]"></div>
        </div>

        <AnimatePresence>
          {flowers.map((flower) => (
            <motion.div
              key={flower.id}
              initial={{ scale: 0, opacity: 0, y: 50, rotate: -20 }}
              animate={{ scale: flower.scale, opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.5, duration: 1.5 }}
              style={{ left: flower.x - 40, top: flower.y - 80, position: 'absolute' }}
              className="group cursor-pointer flex flex-col items-center z-10"
              onClick={(e) => openNote(e, flower.noteIndex)}
              whileHover={{ scale: flower.scale * 1.1 }}
            >
              {/* Unread Indicator */}
              {!viewedNotes.has(flower.noteIndex) && (
                <div className="absolute -top-6 text-2xl animate-bounce drop-shadow-[0_0_10px_rgba(244,114,182,1)] z-20">
                  ✨
                </div>
              )}
              
              {/* CSS Flower representation (fallback for 3D) */}
              <div className="relative w-20 h-20 animate-float">
                <div className="absolute inset-0 bg-pink-400 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
                {/* Petals */}
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-0"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-45"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-90"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-[135deg]"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-180"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-[225deg]"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-[270deg]"></div>
                <div className="absolute top-0 left-1/2 -ml-3 w-6 h-10 bg-gradient-to-t from-purple-500 to-pink-300 rounded-full origin-bottom rotate-[315deg]"></div>
                
                {/* Core */}
                <div className="absolute top-1/2 left-1/2 -mt-2 -ml-2 w-4 h-4 bg-yellow-300 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
              </div>
              
              {/* Stem */}
              <div className="w-1 h-32 bg-gradient-to-b from-green-400 to-transparent -mt-2 rounded-full opacity-60"></div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Note Modal */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm shadow-2xl"
            onClick={() => setActiveNote(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, rotateX: -20 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="relative w-full max-w-lg p-10 bg-gradient-to-br from-purple-100 to-pink-50 rounded-2xl shadow-[0_0_40px_rgba(192,132,252,0.4)] text-center text-purple-900 border border-purple-200"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setActiveNote(null)}
                className="absolute top-4 right-4 text-purple-400 hover:text-purple-600 transition-colors"
                aria-label="Close"
              >
                ✕
              </button>
              
              <div className="mb-6 mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 animate-pulse shadow-md border border-purple-200">
                <span className="text-2xl">💖</span>
              </div>
              
              {/* Clean, readable font for the user's custom longer messages */}
              <p className="text-xl md:text-2xl font-sans font-semibold leading-relaxed tracking-wide drop-shadow-sm text-purple-950">
                {activeNote}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
