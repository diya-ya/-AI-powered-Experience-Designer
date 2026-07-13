"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ExperienceRecord } from "@/lib/schemas/experience";

interface ExperienceListProps {
  experiences: ExperienceRecord[];
  emptyMessage: string;
}

export function ExperienceList({ experiences, emptyMessage }: ExperienceListProps) {
  if (experiences.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {experiences.map((exp, index) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Link
            href={`/experience/${exp.id}`}
            className="block rounded-2xl border border-border bg-white/70 p-4 transition-all hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-heading font-semibold">{exp.title}</h4>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                  {exp.experience.moodExplanation}
                </p>
              </div>
              <Badge variant="secondary">{exp.vibe_tag}</Badge>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {exp.experience.estimatedDurationMinutes} min
              <span className="mx-1">·</span>
              {new Date(exp.created_at).toLocaleDateString()}
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
