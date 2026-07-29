"use server";

import { applicationSchema, type ApplicationData } from "@/lib/application-schema";

type ActionResult = { success: true } | { success: false; error: string };

export async function submitApplication(data: ApplicationData): Promise<ActionResult> {
  const parsed = applicationSchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: "Some fields failed validation. Please review your answers." };
  }

  const webhookUrl = process.env.DISCORD_ALLOWLIST_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("DISCORD_ALLOWLIST_WEBHOOK_URL is not configured.");
    return {
      success: false,
      error: "Applications are temporarily unavailable. Please try again later.",
    };
  }

  const { discordUsername, age, characterName, backstory, scenarioConflict, scenarioRules } =
    parsed.data;

  const embed = {
    title: "New Allowlist Application",
    color: 0xa855f7,
    fields: [
      { name: "Discord", value: discordUsername, inline: true },
      { name: "Age", value: String(age), inline: true },
      { name: "Character Name", value: characterName, inline: false },
      { name: "Backstory", value: truncate(backstory, 1000), inline: false },
      { name: "Scenario — Conflict", value: truncate(scenarioConflict, 1000), inline: false },
      { name: "Scenario — City Law", value: truncate(scenarioRules, 1000), inline: false },
    ],
    timestamp: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embeds: [embed] }),
    });

    if (!res.ok) {
      throw new Error(`Discord webhook responded with ${res.status}`);
    }

    return { success: true };
  } catch (err) {
    console.error("Failed to submit application:", err);
    return {
      success: false,
      error: "Something went wrong sending your application. Please try again.",
    };
  }
}

function truncate(text: string, max: number) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
