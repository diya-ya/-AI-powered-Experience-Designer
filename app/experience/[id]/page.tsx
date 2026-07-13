import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import type { ExperienceContent, ParsedContext } from "@/lib/schemas/experience";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperiencePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirect=/experience/${id}`);
  }

  const { data: experience } = await supabase
    .from("experiences")
    .select("*")
    .eq("id", id)
    .single();

  if (!experience || experience.user_id !== user.id) {
    notFound();
  }

  const { data: savedRow } = await supabase
    .from("saved_experiences")
    .select("experience_id")
    .eq("user_id", user.id)
    .eq("experience_id", id)
    .maybeSingle();

  const content = experience.experience as ExperienceContent;
  const parsedContext = experience.parsed_context as ParsedContext;

  return (
    <div className="px-4 py-10 sm:px-6">
      <ExperienceCard
        experienceId={id}
        content={content}
        isSaved={!!savedRow}
        parsedContext={parsedContext}
      />
    </div>
  );
}
