import { z } from "zod";

export const energyLevelSchema = z.enum(["low", "medium", "high"]);
export const companionsSchema = z.enum(["solo", "friends", "date"]);
export const settingSchema = z.enum(["indoor", "outdoor", "either"]);

export const parsedContextSchema = z.object({
  mood: z.string(),
  energy: energyLevelSchema,
  budget: z.object({
    amount: z.number(),
    currency: z.literal("INR"),
  }),
  availableMinutes: z.number(),
  companions: companionsSchema,
  setting: settingSchema,
});

export const experienceContentSchema = z.object({
  title: z.string(),
  vibeTag: z.string(),
  movie: z.object({
    title: z.string(),
    year: z.number().optional(),
    why: z.string(),
    streamingHint: z.string().optional(),
  }),
  playlist: z.object({
    name: z.string(),
    mood: z.string(),
    tracks: z
      .array(
        z.object({
          title: z.string(),
          artist: z.string(),
        })
      )
      .min(3)
      .max(5),
  }),
  food: z.object({
    name: z.string(),
    type: z.string(),
    estimatedCost: z.number(),
    why: z.string(),
  }),
  activity: z.object({
    name: z.string(),
    description: z.string(),
    durationMinutes: z.number(),
  }),
  quote: z.object({
    text: z.string(),
    author: z.string(),
  }),
  estimatedDurationMinutes: z.number(),
  moodExplanation: z.string(),
});

export const generatedExperienceSchema = z.object({
  parsedContext: parsedContextSchema,
  experience: experienceContentSchema,
});

export const generateRequestSchema = z.object({
  prompt: z.string().min(1).max(2000),
  mood: z.string().optional(),
  energy: energyLevelSchema.optional(),
  budget: z.number().min(0).max(10000).optional(),
  availableMinutes: z.number().min(15).max(480).optional(),
  companions: companionsSchema.optional(),
  remix: z.boolean().optional(),
  previousContext: parsedContextSchema.optional(),
});

export type EnergyLevel = z.infer<typeof energyLevelSchema>;
export type Companions = z.infer<typeof companionsSchema>;
export type Setting = z.infer<typeof settingSchema>;
export type ParsedContext = z.infer<typeof parsedContextSchema>;
export type ExperienceContent = z.infer<typeof experienceContentSchema>;
export type GeneratedExperience = z.infer<typeof generatedExperienceSchema>;
export type GenerateRequest = z.infer<typeof generateRequestSchema>;

export interface ExperienceRecord {
  id: string;
  user_id: string;
  title: string;
  vibe_tag: string;
  parsed_context: ParsedContext;
  experience: ExperienceContent;
  prompt_text: string;
  created_at: string;
}

export interface ProfileRecord {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  favorite_vibes: string[];
  created_at: string;
}
