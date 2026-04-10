import { useState } from "react";
import LandingPage from "./components/LandingPage";
import QuizEngine from "./components/QuizEngine";
import ResultPage from "./components/ResultPage";
import { motion, AnimatePresence } from "motion/react";

type Step = "landing" | "quiz" | "result";

export default function App() {
  const [step, setStep] = useState<Step>("landing");
  const [scores, setScores] = useState<Record<string, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
  });
  const [mbtiType, setMbtiType] = useState("");

  const calculateMBTI = (finalScores: Record<string, number>) => {
    const type = [
      finalScores.E >= finalScores.I ? "E" : "I",
      finalScores.S >= finalScores.N ? "S" : "N",
      finalScores.T >= finalScores.F ? "T" : "F",
      finalScores.J >= finalScores.P ? "J" : "P",
    ].join("");
    
    setMbtiType(type);
    setScores(finalScores);
    setStep("result");
  };

  const reset = () => {
    setStep("landing");
    setScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
    setMbtiType("");
  };

  return (
    <div className="min-h-screen bg-healing-bg text-healing-text selection:bg-healing-blue/20">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-healing-blue/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-healing-green/10 rounded-full blur-[150px]" />
      </div>

      <main className="relative z-10 container mx-auto py-12">
        <AnimatePresence mode="wait">
          {step === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <LandingPage onStart={() => setStep("quiz")} />
            </motion.div>
          )}

          {step === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <QuizEngine onComplete={calculateMBTI} />
            </motion.div>
          )}

          {step === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ResultPage mbtiType={mbtiType} scores={scores} onReset={reset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 py-12 text-center text-healing-muted/40 text-xs border-t border-healing-blue/5">
        <p className="tracking-widest uppercase font-medium">© 2026 MITI x Pokémon • 治愈系人格探索</p>
      </footer>
    </div>
  );
}
