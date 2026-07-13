"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GenerationLoader } from "@/components/dashboard/GenerationLoader";
import { ExperienceList } from "@/components/dashboard/ExperienceList";
import { MOOD_OPTIONS, TIME_PRESETS } from "@/lib/constants";
import type { EnergyLevel, Companions, ExperienceRecord } from "@/lib/schemas/experience";
import { cn } from "@/lib/utils";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [prompt, setPrompt] = useState("");
  const [mood, setMood] = useState<string | null>(null);
  const [energy, setEnergy] = useState<EnergyLevel>("medium");
  const [budget, setBudget] = useState(500);
  const [timeMinutes, setTimeMinutes] = useState(120);
  const [withFriends, setWithFriends] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<ExperienceRecord[]>([]);
  const [saved, setSaved] = useState<ExperienceRecord[]>([]);

  useEffect(() => {
    const initialPrompt = searchParams.get("prompt");
    if (initialPrompt) setPrompt(initialPrompt);
  }, [searchParams]);

  useEffect(() => {
    async function fetchExperiences() {
      try {
        const res = await fetch("/api/experiences");
        if (res.ok) {
          const data = await res.json();
          setHistory(data.history ?? []);
          setSaved(data.saved ?? []);
        }
      } catch {
        // User may not be logged in yet
      }
    }
    fetchExperiences();
  }, []);

  async function handleGenerate() {
    if (!prompt.trim()) {
      setError("Tell us what kind of evening you want.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          mood: mood ?? undefined,
          energy,
          budget,
          availableMinutes: timeMinutes,
          companions: withFriends ? "friends" : "solo",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          router.push(`/login?redirect=/dashboard&prompt=${encodeURIComponent(prompt)}`);
          return;
        }
        throw new Error(data.error ?? "Generation failed");
      }

      router.push(`/experience/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {loading && <GenerationLoader />}
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Design your evening
          </h1>
          <p className="mt-2 text-muted-foreground">
            Describe how you feel — we&apos;ll handle the rest.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl border border-border bg-white/70 p-6 shadow-sm sm:p-8"
        >
          <div className="space-y-6">
            <div>
              <Label htmlFor="prompt" className="text-base font-medium">
                What kind of evening do you want?
              </Label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="I just finished exams and want something relaxing..."
                className="mt-2 min-h-[100px] resize-none rounded-2xl"
              />
            </div>

            <div>
              <Label className="text-base font-medium">Mood</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {MOOD_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMood(mood === option.id ? null : option.id)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm transition-all",
                      mood === option.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/30"
                    )}
                  >
                    {option.emoji} {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Energy</Label>
              <div className="mt-2 flex rounded-full border border-border p-1">
                {(["low", "medium", "high"] as EnergyLevel[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setEnergy(level)}
                    className={cn(
                      "flex-1 rounded-full py-2 text-sm capitalize transition-all",
                      energy === level && "bg-primary text-primary-foreground"
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label className="text-base font-medium">Budget</Label>
                <span className="text-sm font-medium text-primary">₹{budget}</span>
              </div>
              <Slider
                defaultValue={[budget]}
                onValueChange={(v) => {
                  const val = Array.isArray(v) ? v[0] : v;
                  if (typeof val === "number") setBudget(val);
                }}
                min={0}
                max={2000}
                step={50}
                className="mt-3"
              />
            </div>

            <div>
              <Label className="text-base font-medium">Available time</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIME_PRESETS.map((preset) => (
                  <button
                    key={preset.minutes}
                    type="button"
                    onClick={() => setTimeMinutes(preset.minutes)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm transition-all",
                      timeMinutes === preset.minutes
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/30"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-border px-4 py-3">
              <div>
                <Label htmlFor="friends" className="text-base font-medium">
                  With friends
                </Label>
                <p className="text-xs text-muted-foreground">
                  {withFriends ? "Social experience" : "Solo evening"}
                </p>
              </div>
              <Switch
                id="friends"
                checked={withFriends}
                onCheckedChange={setWithFriends}
              />
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <Button
              onClick={handleGenerate}
              size="lg"
              className="w-full rounded-full gap-2"
              disabled={loading}
            >
              <Sparkles className="h-4 w-4" />
              Generate Experience
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-12"
        >
          <Tabs defaultValue="history">
            <TabsList className="rounded-full">
              <TabsTrigger value="history" className="rounded-full">
                History
              </TabsTrigger>
              <TabsTrigger value="saved" className="rounded-full">
                Saved
              </TabsTrigger>
            </TabsList>
            <TabsContent value="history" className="mt-6">
              <ExperienceList
                experiences={history}
                emptyMessage="No experiences yet. Generate your first curated evening!"
              />
            </TabsContent>
            <TabsContent value="saved" className="mt-6">
              <ExperienceList
                experiences={saved}
                emptyMessage="Nothing saved yet. Save experiences you love!"
              />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
