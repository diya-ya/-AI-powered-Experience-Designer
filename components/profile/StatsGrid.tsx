"use client";

import { motion } from "framer-motion";
import { Sparkles, Clock, Heart, TrendingUp } from "lucide-react";

interface StatsGridProps {
  totalExperiences: number;
  totalMinutes: number;
  topMood: string;
  savedCount: number;
}

export function StatsGrid({
  totalExperiences,
  totalMinutes,
  topMood,
  savedCount,
}: StatsGridProps) {
  const stats = [
    {
      label: "Experiences curated",
      value: totalExperiences,
      icon: Sparkles,
    },
    {
      label: "Time curated",
      value: `${totalMinutes} min`,
      icon: Clock,
    },
    {
      label: "Top mood",
      value: topMood || "—",
      icon: TrendingUp,
    },
    {
      label: "Saved favorites",
      value: savedCount,
      icon: Heart,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="rounded-2xl border border-border bg-white/70 p-5"
        >
          <stat.icon className="h-5 w-5 text-primary" />
          <p className="mt-3 font-heading text-2xl font-bold">{stat.value}</p>
          <p className="text-sm text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
