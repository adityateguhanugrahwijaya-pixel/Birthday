"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import canvasConfetti from "canvas-confetti";

type Question = {
  question: string;
  options: string[];
  correct: number;
  message: string;
};

const QUIZ_DATA: Question[] = [
  {
    question: "Where is our first date?",
    options: ["Gramedia", "mall jayapura", "Cancan restaurnat", "Luwak white coffe"],
    correct: 1,
    message: "it was nice Film Is n't it?",
  },
  {
    question: "When is our anniversary?",
    options: ["5 december", "25 march", "28 march", "10 januari"],
    correct: 0,
    message: "Of course! I'll never forget that perfect day. 💕",
  },
  {
    question: "What our playlist called?",
    options: ["one direction", "love", "J & M", "🌹"],
    correct: 3,
    message: "I still hear it whenever I look into your eyes. ✨",
  },
];

export function LoveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return; // Prevent double click

    setSelectedAnswer(index);
    const isCorrect = index === QUIZ_DATA[currentQuestion].correct;
    
    if (isCorrect) {
      setScore(score + 1);
      setFeedback(QUIZ_DATA[currentQuestion].message);
      
      // Mini confetti burst for correct answer
      canvasConfetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#f472b6', '#c084fc']
      });
    } else {
      setFeedback("Oof, almost cutie! 🥺 The right answer was waiting for you.");
    }

    setTimeout(() => {
      setSelectedAnswer(null);
      setFeedback(null);
      
      if (currentQuestion < QUIZ_DATA.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
        triggerGrandConfetti();
      }
    }, 2500);
  };

  const triggerGrandConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      canvasConfetti({
        particleCount: 8,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#6B46C1', '#A78BFA', '#C084FC', '#E0BBE4', '#FBBF24', '#f472b6']
      });
      canvasConfetti({
        particleCount: 8,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#6B46C1', '#A78BFA', '#C084FC', '#E0BBE4', '#FBBF24', '#f472b6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <section className="relative w-full py-24 px-4 flex flex-col items-center justify-center min-h-[80vh]">
      <div className="z-10 text-center mb-12">
        <h2 className="text-4xl md:text-6xl handwriting text-purple-200 drop-shadow-[0_0_10px_rgba(192,132,252,0.8)]">
          How Well Do You Know Our Love? 💜
        </h2>
        <p className="mt-4 text-purple-300">A tiny game for my forever player one.</p>
      </div>

      <div className="relative z-10 w-full max-w-2xl glass-panel rounded-3xl p-8 md:p-12 overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`q-${currentQuestion}`}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-pink-300 font-bold">Question {currentQuestion + 1}/{QUIZ_DATA.length}</span>
                <span className="text-purple-300">Score: {score}</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl text-white font-medium mb-8 leading-relaxed">
                {QUIZ_DATA[currentQuestion].question}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {QUIZ_DATA[currentQuestion].options.map((option, idx) => {
                  let btnColorClass = "bg-purple-900/40 border-purple-500/30 hover:bg-purple-800/60 hover:border-pink-400";
                  
                  if (selectedAnswer !== null) {
                    if (idx === QUIZ_DATA[currentQuestion].correct) {
                      btnColorClass = "bg-green-600/60 border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.5)]";
                    } else if (idx === selectedAnswer) {
                      btnColorClass = "bg-red-600/60 border-red-400";
                    } else {
                      btnColorClass = "bg-purple-900/20 border-purple-500/10 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={selectedAnswer !== null}
                      className={`relative p-4 rounded-xl border text-left transition-all duration-300 ${btnColorClass}`}
                    >
                      <span className="text-purple-50 text-lg">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback Pop */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-8 text-center"
                  >
                    <p className={`text-xl handwriting ${selectedAnswer === QUIZ_DATA[currentQuestion].correct ? 'text-pink-300 drop-shadow-[0_0_5px_rgba(244,114,182,0.8)]' : 'text-purple-300'}`}>
                      {feedback}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring" }}
              className="flex flex-col items-center justify-center text-center h-full py-10"
            >
              <h3 className="text-5xl handwriting text-yellow-300 drop-shadow-[0_0_15px_rgba(251,191,36,0.8)] mb-6">
                You scored {score}/{QUIZ_DATA.length}!
              </h3>
              
              <p className="text-2xl text-purple-200 mb-8 max-w-md mx-auto">
                {score === QUIZ_DATA.length 
                  ? "Flawless! You're my soulmate. 🥰💖" 
                  : "So close! But no matter the score, you already won my heart entirely. 💘"}
              </p>
              
              <div className="w-24 h-24 mb-6 rounded-full bg-pink-500 flex items-center justify-center animate-pulse-glow">
                <span className="text-4xl text-white">🥺</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
