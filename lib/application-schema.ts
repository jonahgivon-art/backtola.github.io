import { z } from "zod";

export const applicationSchema = z.object({
  // Step 1 — Discord Linking
  discordUsername: z
    .string()
    .min(2, "Enter your Discord username.")
    .max(40, "That username looks too long."),
  age: z
    .coerce.number({ invalid_type_error: "Enter a number." })
    .int()
    .min(16, "You must be at least 16 to apply.")
    .max(99, "Enter a valid age."),

  // Step 2 — Character Backstory
  characterName: z
    .string()
    .min(2, "Enter your character's full name.")
    .max(60, "That name looks too long."),
  backstory: z
    .string()
    .min(250, "Backstory must be at least 250 characters.")
    .max(4000, "Backstory must be under 4000 characters."),

  // Step 3 — Scenario Questions
  scenarioConflict: z
    .string()
    .min(150, "Give a bit more detail — at least 150 characters.")
    .max(2000, "Keep it under 2000 characters."),
  scenarioRules: z
    .string()
    .min(150, "Give a bit more detail — at least 150 characters.")
    .max(2000, "Keep it under 2000 characters."),
});

export type ApplicationData = z.infer<typeof applicationSchema>;

export const stepFields: Record<number, (keyof ApplicationData)[]> = {
  0: ["discordUsername", "age"],
  1: ["characterName", "backstory"],
  2: ["scenarioConflict", "scenarioRules"],
};
