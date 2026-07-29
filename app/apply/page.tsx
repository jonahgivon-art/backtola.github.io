import type { Metadata } from "next";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Allowlist Application",
  description:
    "Apply for the Back To LA allowlist. Link your Discord, write your character backstory, and answer two scenario questions.",
};

export default function ApplyPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-20 sm:py-28">
      <p className="font-mono text-xs tracking-[0.2em] text-neon-purple uppercase">
        Get vetted
      </p>
      <h1 className="mt-4 font-display font-700 text-4xl sm:text-5xl text-white">
        Allowlist Application
      </h1>
      <p className="mt-4 text-haze max-w-lg">
        Three short steps. Be specific — staff read every backstory and scenario answer before
        deciding who gets a spot in the city.
      </p>

      <div className="mt-14 rounded-2xl border border-white/10 bg-panel/40 p-6 sm:p-10">
        <ApplicationForm />
      </div>
    </div>
  );
}
