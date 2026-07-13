"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroPrompt } from "@/components/landing/HeroPrompt";
import { VibeCard } from "@/components/landing/VibeCard";
import { TestimonialCarousel } from "@/components/landing/TestimonialCarousel";
import { buttonVariants } from "@/components/ui/button";
import { FEATURED_VIBES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function LandingSections() {
  return (
    <div className="relative">
      <section className="flex min-h-[90vh] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
            AI Experience Designer
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight sm:text-6xl">
            What kind of evening do you want?
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Not another movie picker. Unbored curates complete experiences — film,
            playlist, food, activity, and the perfect vibe for your mood.
          </p>
        </motion.div>

        <div className="mt-12 flex w-full justify-center">
          <HeroPrompt />
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-bold">Featured vibes</h2>
            <p className="mt-2 text-muted-foreground">
              Tap a vibe to start curating instantly
            </p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {FEATURED_VIBES.map((vibe, index) => (
              <VibeCard key={vibe.title} {...vibe} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-white/40 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-heading text-3xl font-bold">
            One prompt. A whole evening.
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Tell us how you feel",
                desc: 'Natural language works. "Exhausted after finals" or "2 hours and ₹500" — we\'ve got you.',
              },
              {
                step: "02",
                title: "AI curates your experience",
                desc: "Movie, playlist, food, activity, quote — everything connected to your mood.",
              },
              {
                step: "03",
                title: "Enjoy, save, or remix",
                desc: "Save favorites, share with friends, or remix for a fresh take on the same vibe.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <span className="font-heading text-4xl font-bold text-primary/30">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center font-heading text-3xl font-bold">
            Loved by the overwhelmed
          </h2>
          <TestimonialCarousel />
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-primary/90 to-terracotta p-10 text-center text-primary-foreground shadow-xl"
        >
          <h2 className="font-heading text-3xl font-bold">Ready to unbore yourself?</h2>
          <p className="mt-3 opacity-90">
            Stop scrolling. Start living. Your curated evening is one prompt away.
          </p>
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ size: "lg", variant: "secondary" }),
              "mt-8 gap-2 rounded-full"
            )}
          >
            Start Curating
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
