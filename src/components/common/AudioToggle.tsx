"use client";

import { useState, useEffect, useRef } from "react";
import { Music, VolumeX } from "lucide-react";

export function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setHasMounted(true);

    const handleFirstInteraction = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.05; // Tiny background volume
        if (audioRef.current.paused) {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(err => console.log("Audio autoplay blocked by browser or file missing", err));
        }
      }
      document.removeEventListener("click", handleFirstInteraction);
    };

    const handlePauseBgMusic = () => {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };

    window.addEventListener("pause-bg-music", handlePauseBgMusic);
    // Wait for the user to interact with the document before attempting auto-play
    document.addEventListener("click", handleFirstInteraction);

    return () => {
      window.removeEventListener("pause-bg-music", handlePauseBgMusic);
      document.removeEventListener("click", handleFirstInteraction);
    };
  }, []);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent global click listener from immediately re-triggering
    if (!audioRef.current) return;
    
    audioRef.current.volume = 0.9 //iny background volume

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.log("Playback failed", err));
    }
    setIsPlaying(!isPlaying);
  };

  if (!hasMounted) return null;

  return (
    <>
      {/* 
        Native HTML5 Audio
        We use a local path so you can put ANY Disney song you want in the public folder!
      */}
      <audio ref={audioRef} src="/media/song.mp3" loop preload="auto" />

      <button
        onClick={togglePlay}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full glass-panel transition-all duration-300 hover:scale-110 focus:outline-none ${
          isPlaying ? "shadow-[0_0_15px_rgba(192,132,252,0.6)]" : ""
        }`}
        aria-label="Toggle Background Music"
      >
        <div className="relative">
          {isPlaying ? (
            <Music className="w-6 h-6 text-purple-200 animate-pulse-glow" />
          ) : (
            <VolumeX className="w-6 h-6 text-purple-300/60" />
          )}
          
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
            </span>
          )}
        </div>
      </button>
    </>
  );
}
