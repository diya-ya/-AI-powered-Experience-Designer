import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { ExperienceRecord } from "@/lib/schemas/experience";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: history } = await supabase
    .from("experiences")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  const { data: savedRows } = await supabase
    .from("saved_experiences")
    .select("experience_id")
    .eq("user_id", user.id)
    .order("saved_at", { ascending: false });

  const savedIds = savedRows?.map((r) => r.experience_id) ?? [];

  let saved: ExperienceRecord[] = [];
  if (savedIds.length > 0) {
    const { data: savedExperiences } = await supabase
      .from("experiences")
      .select("*")
      .in("id", savedIds);
    saved = (savedExperiences as ExperienceRecord[]) ?? [];
  }

  return NextResponse.json({
    history: (history as ExperienceRecord[]) ?? [],
    saved,
  });
}
