"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Bell } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function CommunityPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleWaitlist(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-lavender/20">
          <Users className="h-8 w-8 text-lavender" />
        </div>
        <h1 className="font-heading text-4xl font-bold">Community</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Share curated experiences, discover vibes, remix others&apos; evenings.
          Coming soon.
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-white/70 p-6 text-left">
          <h2 className="font-heading text-lg font-semibold">What&apos;s coming</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Publish your curated experiences</li>
            <li>Like, save, and remix community picks</li>
            <li>Search experiences by vibe</li>
            <li>Discover what others are doing tonight</li>
          </ul>
        </div>

        {!submitted ? (
          <form onSubmit={handleWaitlist} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="Get notified when we launch"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-full"
            />
            <Button type="submit" className="rounded-full gap-2 shrink-0">
              <Bell className="h-4 w-4" />
              Join waitlist
            </Button>
          </form>
        ) : (
          <p className="mt-8 text-sm text-sage">
            You&apos;re on the list! We&apos;ll let you know when Community launches.
          </p>
        )}

        <Link
          href="/dashboard"
          className={cn(buttonVariants({ variant: "ghost" }), "mt-6 rounded-full")}
        >
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
