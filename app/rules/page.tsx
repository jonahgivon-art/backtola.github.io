import type { Metadata } from "next";
import RulesAccordion from "@/components/RulesAccordion";

export const metadata: Metadata = {
  title: "Rules & Lore",
  description:
    "City laws, roleplay standards, and the history of Los Angeles on Back To LA — a hardcore GTA V FiveM roleplay server.",
};

export default function RulesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-20 sm:py-28">
      <p className="font-mono text-xs tracking-[0.2em] text-neon-purple uppercase">
        Know before you go
      </p>
      <h1 className="mt-4 font-display font-700 text-4xl sm:text-5xl text-white">
        Rules &amp; Lore
      </h1>
      <p className="mt-4 text-haze max-w-xl">
        Every character in Back To LA answers to the same city laws. Read through community
        conduct, roleplay standards, faction law, and the history that shapes the streets.
      </p>

      <div className="mt-14">
        <RulesAccordion />
      </div>
    </div>
  );
}
