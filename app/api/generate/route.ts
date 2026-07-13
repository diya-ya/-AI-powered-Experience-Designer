import { NextResponse } from "next/server";
import { generateExperience } from "@/lib/openai";
import { createClient } from "@/lib/supabase/server";
import { generateRequestSchema } from "@/lib/schemas/experience";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const input = generateRequestSchema.parse(body);

    const result = await generateExperience(input);

    const { data, error } = await supabase
      .from("experiences")
      .insert({
        user_id: user.id,
        title: result.experience.title,
        vibe_tag: result.experience.vibeTag,
        parsed_context: result.parsedContext,
        experience: result.experience,
        prompt_text: input.prompt,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Failed to save experience" }, { status: 500 });
    }

    return NextResponse.json({ id: data.id, ...result });
  } catch (error) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate experience";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
