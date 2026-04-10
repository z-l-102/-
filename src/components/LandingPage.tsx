import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-2xl relative"
      >
        {/* Soft decorative glow */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-healing-blue/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-healing-green/10 rounded-full blur-[120px] -z-10" />
        
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 border border-white/80 text-healing-muted text-sm font-medium mb-10 healing-shadow">
          <Sparkles className="w-4 h-4 text-healing-blue" />
          <span>心灵治愈之旅</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-healing-text mb-8 leading-tight">
          遇见你的<br/>
          <span className="text-healing-blue">宝可梦</span> 守护灵
        </h1>
        
        <p className="text-lg md:text-xl text-healing-muted mb-16 leading-relaxed max-w-lg mx-auto font-light">
          在喧嚣的世界中，寻找一份宁静。<br/>
          通过简单的对话，发现那个一直默默守护你的灵魂伙伴。
        </p>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="group relative inline-flex items-center gap-4 px-12 py-5 bg-healing-blue text-white rounded-full font-medium text-xl transition-all healing-shadow hover:bg-[#97A7B7]"
        >
          开始探索
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </motion.button>
        
        <div className="mt-20 flex items-center justify-center gap-10 text-healing-muted/60 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-healing-blue/40" />
            20 道治愈系题目
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-healing-green/40" />
            16 种人格图鉴
          </div>
        </div>
      </motion.div>
    </div>
  );
}
