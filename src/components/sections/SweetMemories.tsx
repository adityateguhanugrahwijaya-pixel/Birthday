"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";

const MEMORIES = [
  {
    id: 1,
    title: "Our First Date",
    desc: "Our First date at the cinema watching Avatar 4 we took some photo in the photobooth",
    type: "image",
    src: "/media/FirstDate.jpeg",
  },
  {
    id: 2,
    title: "Avatar Date",
    desc: "Photoo Me and You Infront of the cinema XXI",
    type: "image",
    src: "/media/FirstDateAvatar.webp",
  },
  {
    id: 3,
    title: "Second Date",
    desc: "CANCAN RESTAURANT!!! PLAYING LEGOS WITH U",
    type: "image",
    src: "/media/SecondDate.png",
  },
  {
    id: 4,
    title: "Third Date",
    desc: "Nonton Hopper Terus ke Grammed kamu beli buku aku juga beli buku",
    type: "image",
    src: "/media/ThirdDate.png",
  },
  {
    id: 5,
    title: "A Perfect Christmas",
    desc: "Fotoo di bawah pohon natal di youth",
    type: "image",
    src: "/media/Christmas.webp",
  },
  {
    id: 6,
    title: "Your photos",
    desc: "basicly its your photo, idk its look cute & funny tho",
    type: "image",
    src: "/media/1.png",
  },
  {
    id: 7,
    title: "Recap Memories",
    desc: "Recap of our memories togather",
    type: "image",
    src: "/media/Recap.jpg",
  },
];

export function SweetMemories() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextMemory = () => {
    if (currentIndex < MEMORIES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevMemory = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const memory = MEMORIES[currentIndex];

  return (
    <section className="relative w-full h-[85vh] py-12 px-4 flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 text-center mb-8">
        <h2 className="text-5xl md:text-7xl handwriting text-pink-300 drop-shadow-[0_0_10px_rgba(244,114,182,0.8)]">
          Our Sweetest Memories
        </h2>
        <p className="mt-4 text-purple-200 glass-panel inline-block px-6 py-2 rounded-full">
          {currentIndex + 1} of {MEMORIES.length}
        </p>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-center h-full max-h-[70vh]">
        {/* Carousel Container */}
        <div className="relative w-full h-full flex items-center justify-center">
          
          {/* Navigation Buttons */}
          <button 
            onClick={prevMemory}
            disabled={currentIndex === 0}
            className={`absolute left-0 md:-left-12 z-30 p-3 rounded-full glass-panel transition-all ${currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 hover:bg-white/20'}`}
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="glass-panel p-6 md:p-8 rounded-3xl w-full max-w-4xl flex flex-col md:flex-row items-center gap-8 shadow-2xl h-full overflow-y-auto"
            >
              {/* Flexible Uncropped Image Container */}
              <div className="relative w-full md:w-1/2 flex items-center justify-center rounded-2xl overflow-hidden border-2 border-purple-400/30 bg-black/20 p-2">
                {memory.type === "video" ? (
                  <video
                    src={memory.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="object-contain w-full max-h-[60vh] rounded-xl drop-shadow-[0_0_15px_rgba(244,114,182,0.3)]"
                  />
                ) : (
                  <img
                    src={memory.src}
                    alt={memory.title}
                    className="object-contain w-full max-h-[60vh] rounded-xl drop-shadow-[0_0_15px_rgba(244,114,182,0.3)]"
                  />
                )}
              </div>

              {/* Text Description */}
              <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                <h3 className="text-4xl md:text-5xl handwriting text-purple-100 mb-6 drop-shadow-md">
                  {memory.title}
                </h3>
                <p className="text-purple-200 text-lg md:text-xl leading-relaxed">
                  {memory.desc}
                </p>
                
                <div className="mt-8 flex gap-2">
                  {MEMORIES.map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-pink-400 scale-125 shadow-[0_0_8px_rgba(244,114,182,0.8)]' : 'bg-purple-800/50 hover:bg-purple-600'}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button 
            onClick={nextMemory}
            disabled={currentIndex === MEMORIES.length - 1}
            className={`absolute right-0 md:-right-12 z-30 p-3 rounded-full glass-panel transition-all ${currentIndex === MEMORIES.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 hover:bg-white/20'}`}
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
