"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { EXAMPLE_PROMPTS } from "@/lib/constants";
import { useState } from "react";

export function HeroPrompt() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");

  function handleSubmit() {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    router.push(`/dashboard?prompt=${encodeURIComponent(trimmed)}`);
  }

  function handleExample(example: string) {
    router.push(`/dashboard?prompt=${encodeURIComponent(example)}`);
  }

  return (
    <div className="w-full max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-hero rounded-3xl p-2 shadow-lg shadow-terracotta/5"
      >
        <Textarea
          placeholder="I'm exhausted after finals and want something cozy..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="min-h-[120px] resize-none border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
        <div className="flex items-center justify-between px-3 pb-3">
          <p className="text-xs text-muted-foreground">Press Enter to start</p>
          <Button onClick={handleSubmit} className="rounded-full gap-2" disabled={!prompt.trim()}>
            Curate my evening
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 flex flex-wrap justify-center gap-2"
      >
        {EXAMPLE_PROMPTS.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => handleExample(example)}
            className="rounded-full border border-border bg-white/60 px-4 py-2 text-sm text-muted-foreground transition-all hover:border-primary/30 hover:bg-white hover:text-foreground"
          >
            {example}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
