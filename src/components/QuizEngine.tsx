import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QUESTIONS } from "../data/mbtiData";
import { ChevronRight } from "lucide-react";

interface QuizEngineProps {
  onComplete: (scores: Record<string, number>) => void;
}

export default function QuizEngine({ onComplete }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
  });

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (dimension: string, weight: number) => {
    const newScores = { ...scores, [dimension]: scores[dimension] + weight };
    setScores(newScores);

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(newScores);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-6 py-12 flex flex-col min-h-[75vh] justify-center">
      {/* Progress Bar */}
      <div className="mb-20">
        <div className="flex justify-between items-end mb-4">
          <span className="text-healing-muted text-sm font-medium">探索进度</span>
          <span className="text-healing-blue text-sm font-bold">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/60 rounded-full overflow-hidden healing-shadow">
          <motion.div
            className="h-full bg-healing-blue"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-16"
        >
          <div className="space-y-6 text-center">
            <span className="inline-block px-4 py-1 rounded-full bg-healing-blue/10 text-healing-blue text-xs font-bold tracking-widest uppercase">
              Question {currentIndex + 1}
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-healing-text leading-tight">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="grid gap-6">
            {currentQuestion.options.map((option, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleAnswer(option.dimension, option.weight)}
                className="group flex items-center justify-between p-8 rounded-[2.5rem] bg-white/70 border border-white/90 hover:bg-white hover:border-healing-blue/30 transition-all text-left healing-shadow"
              >
                <span className="text-xl text-healing-text font-light group-hover:text-healing-blue transition-colors">
                  {option.text}
                </span>
                <div className="w-10 h-10 rounded-full bg-healing-bg flex items-center justify-center group-hover:bg-healing-blue/10 transition-colors">
                  <ChevronRight className="w-5 h-5 text-healing-muted group-hover:text-healing-blue transition-colors" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-24 text-center">
        <p className="text-healing-muted/40 text-sm italic font-light tracking-wide">
          倾听内心的声音，选择最契合的答案
        </p>
      </div>
    </div>
  );
}
