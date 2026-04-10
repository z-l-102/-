import { motion } from "motion/react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

interface DimensionScores {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

interface MBTIRadarChartProps {
  scores: DimensionScores;
  color: string;
}

export default function MBTIRadarChart({ scores, color }: MBTIRadarChartProps) {
  const data = [
    { subject: "外倾 (E)", A: (scores.E / (scores.E + scores.I)) * 100 },
    { subject: "直觉 (N)", A: (scores.N / (scores.N + scores.S)) * 100 },
    { subject: "情感 (F)", A: (scores.F / (scores.F + scores.T)) * 100 },
    { subject: "知觉 (P)", A: (scores.P / (scores.P + scores.J)) * 100 },
    { subject: "内倾 (I)", A: (scores.I / (scores.E + scores.I)) * 100 },
    { subject: "感觉 (S)", A: (scores.S / (scores.N + scores.S)) * 100 },
    { subject: "思考 (T)", A: (scores.T / (scores.F + scores.T)) * 100 },
    { subject: "判断 (J)", A: (scores.J / (scores.P + scores.J)) * 100 },
  ];

  return (
    <div className="w-full h-64 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#E2E8F0" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: "#6A6A6A", fontSize: 11, fontWeight: 400 }} />
          <Radar
            name="Score"
            dataKey="A"
            stroke={color}
            fill={color}
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
