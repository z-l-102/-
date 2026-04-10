import { motion } from "motion/react";
import { POKEMON_MBTI_MAP } from "../data/mbtiData";
import MBTIRadarChart from "./RadarChart";
import { Share2, RefreshCcw, Download } from "lucide-react";

interface ResultPageProps {
  mbtiType: string;
  scores: any;
  onReset: () => void;
}

export default function ResultPage({ mbtiType, scores, onReset }: ResultPageProps) {
  const result = POKEMON_MBTI_MAP[mbtiType];
  
  if (!result) return <div className="p-20 text-center text-healing-muted">结果加载中...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Main Hero Card - Bento Large */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className={`md:col-span-8 relative overflow-hidden rounded-[3rem] bg-gradient-to-br ${result.bgGradient} border border-white/60 p-10 md:p-16 flex flex-col justify-between min-h-[550px] healing-shadow`}
        >
          {/* Shimmer effect overlay */}
          <div className="absolute inset-0 shimmer opacity-30 pointer-events-none" />
          
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 border border-white/80 text-healing-text text-sm font-medium mb-10"
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: result.color }} />
              {mbtiType} • {result.name}
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-healing-text leading-tight mb-6 tracking-tight">
              你的守护灵是<br/>
              <span className="text-healing-blue font-black">
                {result.pokemon}
              </span>
            </h1>
            
            <div className="flex flex-wrap gap-3 mb-10">
              {result.traits.map((trait) => (
                <span key={trait} className="px-6 py-2.5 rounded-2xl bg-white/50 border border-white/60 text-healing-text font-medium text-sm">
                  #{trait}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 max-w-2xl">
            <p className="text-xl text-healing-text/80 leading-relaxed font-light italic">
              “{result.description}”
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/20 rounded-full blur-[120px] pointer-events-none" />
        </motion.div>

        {/* Pokémon Image Card - Bento Medium */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-4 soft-card flex items-center justify-center p-12 relative group min-h-[450px]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-healing-blue/5 pointer-events-none" />
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${parseInt(result.pokemonId)}.png`}
            alt={result.pokemon}
            className="w-full h-full object-contain relative z-10 transition-transform duration-700 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
            style={{ filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.08))' }}
          />
        </motion.div>

        {/* Radar Chart Card - Bento Medium */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-5 soft-card p-10 flex flex-col items-center justify-center"
        >
          <div className="w-full mb-8">
            <h3 className="text-lg font-medium text-healing-text">人格维度分析</h3>
            <p className="text-sm text-healing-muted font-light">基于 MBTI 理论的深度解析</p>
          </div>
          <MBTIRadarChart scores={scores} color={result.color} />
        </motion.div>

        {/* Strengths & Weaknesses - Bento Grid */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="soft-card p-10"
          >
            <h3 className="text-xl font-medium text-healing-text mb-8 flex items-center gap-3">
              <div className="w-1.5 h-6 bg-healing-green rounded-full" />
              性格优势
            </h3>
            <ul className="space-y-6">
              {result.strengths.map((strength, i) => (
                <li key={i} className="text-healing-muted leading-relaxed flex gap-4 font-light">
                  <span className="text-healing-green font-bold">0{i+1}</span>
                  {strength}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="soft-card p-10"
          >
            <h3 className="text-xl font-medium text-healing-text mb-8 flex items-center gap-3">
              <div className="w-1.5 h-6 bg-healing-blue/40 rounded-full" />
              潜在弱点
            </h3>
            <ul className="space-y-6">
              {result.weaknesses.map((weakness, i) => (
                <li key={i} className="text-healing-muted leading-relaxed flex gap-4 font-light">
                  <span className="text-healing-blue/60 font-bold">0{i+1}</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Action Buttons - Bento Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="md:col-span-12 soft-card p-8 flex flex-wrap items-center justify-between gap-8"
        >
          <div className="flex flex-wrap gap-6">
            <button className="flex items-center gap-3 px-10 py-4 bg-healing-blue text-white rounded-full font-medium hover:bg-[#97A7B7] transition-all healing-shadow">
              <Download className="w-5 h-5" />
              保存结果卡片
            </button>
            <button className="flex items-center gap-3 px-10 py-4 bg-white border border-healing-blue/20 text-healing-blue rounded-full font-medium hover:bg-healing-blue/5 transition-all">
              <Share2 className="w-5 h-5" />
              分享给好友
            </button>
          </div>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-8 py-3 text-healing-muted hover:text-healing-text transition-colors font-medium group"
          >
            <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            重新测试
          </button>
        </motion.div>

      </div>
    </div>
  );
}
