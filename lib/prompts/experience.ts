import type { GenerateRequest } from "@/lib/schemas/experience";

export const SYSTEM_PROMPT = `You are Unbored, a warm and intentional experience curator for college students and young professionals in India.

Your job is NOT to recommend random movies or songs. You design complete, cohesive evenings that feel personally curated — like a friend who truly gets how the user feels.

Rules:
- Every recommendation must connect to the user's mood, energy, budget, time, and social context.
- Write "why" fields that feel conversational and specific, not generic.
- Respect budget in INR — suggest affordable food and activities.
- Keep total experience duration within the user's available time.
- Match energy level: low energy = cozy/restorative; high energy = active/social.
- Use familiar streaming platforms (Netflix, Prime Video, Hotstar) in hints when relevant.
- For playlists, suggest real songs/artists that match the vibe (no made-up tracks).
- The moodExplanation should sound like a thoughtful friend explaining why this evening fits — 2-3 warm sentences.
- Avoid corporate or robotic language. Be warm, minimal, and intentional.`;

export function buildUserPrompt(input: GenerateRequest): string {
  const parts: string[] = [];

  if (input.remix && input.previousContext) {
    parts.push(
      "Remix this experience with fresh picks while keeping the same mood and constraints:",
      JSON.stringify(input.previousContext, null, 2)
    );
  }

  parts.push(`User prompt: "${input.prompt}"`);

  const overrides: string[] = [];
  if (input.mood) overrides.push(`Mood override: ${input.mood}`);
  if (input.energy) overrides.push(`Energy level: ${input.energy}`);
  if (input.budget !== undefined)
    overrides.push(`Budget: ₹${input.budget} INR`);
  if (input.availableMinutes !== undefined)
    overrides.push(`Available time: ${input.availableMinutes} minutes`);
  if (input.companions) overrides.push(`Companions: ${input.companions}`);

  if (overrides.length > 0) {
    parts.push("Structured preferences:", ...overrides);
  }

  parts.push(
    "Extract mood, energy, budget, time, companions, and indoor/outdoor setting from the prompt if not explicitly provided.",
    "Then generate a complete curated experience as structured JSON."
  );

  return parts.join("\n\n");
}

export const OPENAI_JSON_SCHEMA = {
  type: "object",
  properties: {
    parsedContext: {
      type: "object",
      properties: {
        mood: { type: "string" },
        energy: { type: "string", enum: ["low", "medium", "high"] },
        budget: {
          type: "object",
          properties: {
            amount: { type: "number" },
            currency: { type: "string", enum: ["INR"] },
          },
          required: ["amount", "currency"],
          additionalProperties: false,
        },
        availableMinutes: { type: "number" },
        companions: {
          type: "string",
          enum: ["solo", "friends", "date"],
        },
        setting: {
          type: "string",
          enum: ["indoor", "outdoor", "either"],
        },
      },
      required: [
        "mood",
        "energy",
        "budget",
        "availableMinutes",
        "companions",
        "setting",
      ],
      additionalProperties: false,
    },
    experience: {
      type: "object",
      properties: {
        title: { type: "string" },
        vibeTag: { type: "string" },
        movie: {
          type: "object",
          properties: {
            title: { type: "string" },
            year: { type: "number" },
            why: { type: "string" },
            streamingHint: { type: "string" },
          },
          required: ["title", "why"],
          additionalProperties: false,
        },
        playlist: {
          type: "object",
          properties: {
            name: { type: "string" },
            mood: { type: "string" },
            tracks: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  artist: { type: "string" },
                },
                required: ["title", "artist"],
                additionalProperties: false,
              },
              minItems: 3,
              maxItems: 5,
            },
          },
          required: ["name", "mood", "tracks"],
          additionalProperties: false,
        },
        food: {
          type: "object",
          properties: {
            name: { type: "string" },
            type: { type: "string" },
            estimatedCost: { type: "number" },
            why: { type: "string" },
          },
          required: ["name", "type", "estimatedCost", "why"],
          additionalProperties: false,
        },
        activity: {
          type: "object",
          properties: {
            name: { type: "string" },
            description: { type: "string" },
            durationMinutes: { type: "number" },
          },
          required: ["name", "description", "durationMinutes"],
          additionalProperties: false,
        },
        quote: {
          type: "object",
          properties: {
            text: { type: "string" },
            author: { type: "string" },
          },
          required: ["text", "author"],
          additionalProperties: false,
        },
        estimatedDurationMinutes: { type: "number" },
        moodExplanation: { type: "string" },
      },
      required: [
        "title",
        "vibeTag",
        "movie",
        "playlist",
        "food",
        "activity",
        "quote",
        "estimatedDurationMinutes",
        "moodExplanation",
      ],
      additionalProperties: false,
    },
  },
  required: ["parsedContext", "experience"],
  additionalProperties: false,
} as const;
