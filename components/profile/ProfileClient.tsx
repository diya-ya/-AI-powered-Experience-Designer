"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { VibePicker } from "@/components/profile/VibePicker";
import { StatsGrid } from "@/components/profile/StatsGrid";
import { ExperienceList } from "@/components/dashboard/ExperienceList";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";
import type { ExperienceRecord, ProfileRecord } from "@/lib/schemas/experience";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProfileClientProps {
  profile: ProfileRecord;
  experiences: ExperienceRecord[];
  saved: ExperienceRecord[];
  stats: {
    totalExperiences: number;
    totalMinutes: number;
    topMood: string;
    savedCount: number;
    recentCategories: string[];
  };
}

export function ProfileClient({
  profile,
  experiences,
  saved,
  stats,
}: ProfileClientProps) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(profile.display_name ?? "");
  const [favoriteVibes, setFavoriteVibes] = useState(profile.favorite_vibes ?? []);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  async function handleSave() {
    setSaving(true);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        display_name: displayName,
        favorite_vibes: favoriteVibes,
      }),
    });
    setSaving(false);
    if (res.ok) {
      setSavedMessage("Profile updated!");
      setTimeout(() => setSavedMessage(""), 2000);
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  const initials = (displayName || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-10 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <Avatar className="h-20 w-20">
          <AvatarImage src={profile.avatar_url ?? undefined} />
          <AvatarFallback className="bg-primary/10 text-primary text-xl">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 text-center sm:text-left">
          <h1 className="font-heading text-3xl font-bold">Your Profile</h1>
          <p className="mt-1 text-muted-foreground">
            Member since {new Date(profile.created_at).toLocaleDateString()}
          </p>
        </div>
        <Button variant="ghost" className="rounded-full gap-2" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>

      <StatsGrid {...stats} />

      <div className="mt-10 rounded-3xl border border-border bg-white/70 p-6 sm:p-8">
        <h2 className="font-heading text-xl font-semibold">Edit profile</h2>
        <div className="mt-6 space-y-6">
          <div>
            <Label htmlFor="displayName">Display name</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-2 rounded-xl"
            />
          </div>
          <div>
            <Label>Favorite vibes</Label>
            <div className="mt-2">
              <VibePicker selected={favoriteVibes} onChange={setFavoriteVibes} />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={handleSave} disabled={saving} className="rounded-full">
              {saving ? "Saving..." : "Save changes"}
            </Button>
            {savedMessage && (
              <span className="text-sm text-sage">{savedMessage}</span>
            )}
          </div>
        </div>
      </div>

      {stats.recentCategories.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 font-heading text-xl font-semibold">
            Recently explored
          </h2>
          <div className="flex flex-wrap gap-2">
            {stats.recentCategories.map((cat) => (
              <Badge key={cat} variant="secondary">
                {cat}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <h2 className="mb-4 font-heading text-xl font-semibold">Saved experiences</h2>
        <ExperienceList
          experiences={saved}
          emptyMessage="Save experiences you love to see them here."
        />
      </div>

      <div className="mt-10">
        <h2 className="mb-4 font-heading text-xl font-semibold">Recent history</h2>
        <ExperienceList
          experiences={experiences.slice(0, 6)}
          emptyMessage="Your curated evenings will appear here."
        />
      </div>
    </div>
  );
}
