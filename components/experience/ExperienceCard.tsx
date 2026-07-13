"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Film,
  Music,
  UtensilsCrossed,
  Sparkles,
  Quote,
  Clock,
  Bookmark,
  Share2,
  Shuffle,
  RefreshCw,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GenerationLoader } from "@/components/dashboard/GenerationLoader";
import type { ExperienceContent, ParsedContext } from "@/lib/schemas/experience";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  experienceId: string;
  content: ExperienceContent;
  isSaved: boolean;
  parsedContext: ParsedContext;
}

function Section({
  icon: Icon,
  title,
  children,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="rounded-2xl border border-border bg-white/80 p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-primary">
        <Icon className="h-4 w-4" />
        <h3 className="text-sm font-semibold uppercase tracking-wide">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export function ExperienceCard({ experienceId, content, isSaved, parsedContext }: ExperienceCardProps) {
  const router = useRouter();
  const [saved, setSaved] = useState(isSaved);
  const [loading, setLoading] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  async function handleSave() {
    const res = await fetch(`/api/experiences/${experienceId}/save`, {
      method: saved ? "DELETE" : "POST",
    });
    if (res.ok) setSaved(!saved);
  }

  async function handleShare() {
    const url = `${window.location.origin}/experience/${experienceId}`;
    if (navigator.share) {
      await navigator.share({
        title: content.title,
        text: content.moodExplanation,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      setShareMessage("Link copied!");
      setTimeout(() => setShareMessage(""), 2000);
    }
  }

  async function handleRemix(parsedContext: ParsedContext) {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "Remix this experience with fresh picks",
          remix: true,
          previousContext: parsedContext,
        }),
      });
      const data = await res.json();
      if (data.id) router.push(`/experience/${data.id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {loading && <GenerationLoader />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mx-auto max-w-4xl"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge className="mb-3">{content.vibeTag}</Badge>
            <h1 className="font-heading text-3xl font-bold sm:text-4xl">{content.title}</h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="text-sm">{content.estimatedDurationMinutes} min total</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Section icon={Film} title="Movie" delay={0.1}>
            <p className="font-heading text-lg font-semibold">
              {content.movie.title}
              {content.movie.year && (
                <span className="text-muted-foreground"> ({content.movie.year})</span>
              )}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {content.movie.why}
            </p>
            {content.movie.streamingHint && (
              <p className="mt-2 text-xs text-primary">{content.movie.streamingHint}</p>
            )}
          </Section>

          <Section icon={Music} title="Playlist" delay={0.15}>
            <p className="font-heading text-lg font-semibold">{content.playlist.name}</p>
            <p className="text-sm text-muted-foreground">{content.playlist.mood}</p>
            <ul className="mt-3 space-y-1">
              {content.playlist.tracks.map((track) => (
                <li key={`${track.title}-${track.artist}`} className="text-sm">
                  {track.title} — <span className="text-muted-foreground">{track.artist}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section icon={UtensilsCrossed} title="Food" delay={0.2}>
            <p className="font-heading text-lg font-semibold">{content.food.name}</p>
            <p className="text-sm text-muted-foreground">
              {content.food.type} · ~₹{content.food.estimatedCost}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {content.food.why}
            </p>
          </Section>

          <Section icon={Sparkles} title="Activity" delay={0.25}>
            <p className="font-heading text-lg font-semibold">{content.activity.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {content.activity.description}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {content.activity.durationMinutes} min
            </p>
          </Section>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 rounded-2xl border border-border bg-accent/50 p-6"
        >
          <div className="flex items-start gap-3">
            <Quote className="mt-1 h-5 w-5 shrink-0 text-lavender" />
            <div>
              <p className="font-heading text-lg italic leading-relaxed">
                &ldquo;{content.quote.text}&rdquo;
              </p>
              <p className="mt-2 text-sm text-muted-foreground">— {content.quote.author}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-4 rounded-2xl border border-primary/20 bg-primary/5 p-6"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
            Why this matches your mood
          </h3>
          <p className="mt-2 leading-relaxed">{content.moodExplanation}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Button
            variant={saved ? "secondary" : "default"}
            className="rounded-full gap-2"
            onClick={handleSave}
          >
            <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
            {saved ? "Saved" : "Save"}
          </Button>
          <Button variant="outline" className="rounded-full gap-2" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
            {shareMessage || "Share"}
          </Button>
          <Button
            variant="outline"
            className="rounded-full gap-2"
            onClick={() => handleRemix(parsedContext)}
          >
            <Shuffle className="h-4 w-4" />
            Remix
          </Button>
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "ghost" }), "rounded-full gap-2")}
          >
            <RefreshCw className="h-4 w-4" />
            Generate Another
          </Link>
        </motion.div>
      </motion.div>
    </>
  );
}
