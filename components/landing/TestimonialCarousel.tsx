"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";

export function TestimonialCarousel() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {TESTIMONIALS.map((item, index) => (
        <motion.blockquote
          key={item.author}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 }}
          className="rounded-2xl border border-border bg-white/70 p-6 shadow-sm"
        >
          <p className="text-sm leading-relaxed text-foreground/90">
            &ldquo;{item.quote}&rdquo;
          </p>
          <footer className="mt-4">
            <p className="font-medium">{item.author}</p>
            <p className="text-xs text-muted-foreground">{item.role}</p>
          </footer>
        </motion.blockquote>
      ))}
    </div>
  );
}
