import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileClient } from "@/components/profile/ProfileClient";
import type {
  ExperienceContent,
  ExperienceRecord,
  ParsedContext,
  ProfileRecord,
} from "@/lib/schemas/experience";

function computeStats(experiences: ExperienceRecord[], savedCount: number) {
  const totalMinutes = experiences.reduce(
    (sum, exp) => sum + (exp.experience as ExperienceContent).estimatedDurationMinutes,
    0
  );

  const moodCounts: Record<string, number> = {};
  const categories = new Set<string>();

  for (const exp of experiences) {
    const ctx = exp.parsed_context as ParsedContext;
    moodCounts[ctx.mood] = (moodCounts[ctx.mood] ?? 0) + 1;
    categories.add(ctx.setting);
    categories.add(ctx.energy);
  }

  const topMood =
    Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";

  return {
    totalExperiences: experiences.length,
    totalMinutes,
    topMood,
    savedCount,
    recentCategories: Array.from(categories).slice(0, 6),
  };
}

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/profile");
  }

  let { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    const { data: newProfile } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        display_name:
          user.user_metadata?.full_name ??
          user.user_metadata?.name ??
          user.email?.split("@")[0],
        avatar_url: user.user_metadata?.avatar_url,
      })
      .select()
      .single();
    profile = newProfile;
  }

  const { data: experiences } = await supabase
    .from("experiences")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const { data: savedRows } = await supabase
    .from("saved_experiences")
    .select("experience_id")
    .eq("user_id", user.id);

  const savedIds = savedRows?.map((r) => r.experience_id) ?? [];
  let saved: ExperienceRecord[] = [];

  if (savedIds.length > 0) {
    const { data: savedExperiences } = await supabase
      .from("experiences")
      .select("*")
      .in("id", savedIds);
    saved = (savedExperiences as ExperienceRecord[]) ?? [];
  }

  const allExperiences = (experiences as ExperienceRecord[]) ?? [];
  const stats = computeStats(allExperiences, saved.length);

  return (
    <ProfileClient
      profile={profile as ProfileRecord}
      experiences={allExperiences}
      saved={saved}
      stats={stats}
    />
  );
}
