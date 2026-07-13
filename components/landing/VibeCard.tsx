"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface VibeCardProps {
  title: string;
  description: string;
  emoji: string;
  gradient: string;
  index: number;
}

export function VibeCard({ title, description, emoji, gradient, index }: VibeCardProps) {
  const router = useRouter();

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={() =>
        router.push(`/dashboard?prompt=${encodeURIComponent(`I want a ${title.toLowerCase()} evening`)}`)
      }
      className={`flex min-w-[260px] flex-col gap-3 rounded-2xl bg-gradient-to-br ${gradient} p-6 text-left shadow-sm transition-shadow hover:shadow-md`}
    >
      <span className="text-3xl">{emoji}</span>
      <div>
        <h3 className="font-heading text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.button>
  );
}
