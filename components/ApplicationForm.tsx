"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  applicationSchema,
  stepFields,
  type ApplicationData,
} from "@/lib/application-schema";
import { submitApplication } from "@/app/actions/submitApplication";

const steps = ["Discord Linking", "Character Backstory", "Scenario Questions"];

export default function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const {
    register,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationData>({
    resolver: zodResolver(applicationSchema),
    mode: "onBlur",
  });

  const progress = ((step + 1) / steps.length) * 100;

  async function next() {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  const onSubmit = async (data: ApplicationData) => {
    setSubmitting(true);
    setSubmitError(null);
    const result = await submitApplication(data);
    setSubmitting(false);

    if (result.success) {
      setDone(true);
    } else {
      setSubmitError(result.error);
    }
  };

  if (done) {
    return (
      <div className="text-center py-16">
        <CheckCircle2 className="mx-auto text-neon-purple" size={44} />
        <h2 className="mt-5 font-display text-2xl text-white">Application submitted</h2>
        <p className="mt-2 text-haze max-w-sm mx-auto">
          Our staff team reviews applications within 48 hours. Keep an eye on your Discord DMs.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-2 flex justify-between text-xs text-haze font-mono">
        <span>{steps[step]}</span>
        <span>
          {step + 1} / {steps.length}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden mb-10">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-violet to-neon-purple shadow-neon"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <Field label="Discord username" error={errors.discordUsername?.message}>
                <input
                  {...register("discordUsername")}
                  placeholder="yourname"
                  className={inputClass(!!errors.discordUsername)}
                />
              </Field>
              <Field label="Age" error={errors.age?.message}>
                <input
                  type="number"
                  {...register("age")}
                  placeholder="18"
                  className={inputClass(!!errors.age)}
                />
              </Field>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <Field label="Character full name" error={errors.characterName?.message}>
                <input
                  {...register("characterName")}
                  placeholder="e.g. Marcus Reyes"
                  className={inputClass(!!errors.characterName)}
                />
              </Field>
              <Field
                label="Character backstory"
                hint="Minimum 250 characters."
                error={errors.backstory?.message}
              >
                <textarea
                  {...register("backstory")}
                  rows={7}
                  placeholder="Where did they grow up? What brought them to Los Angeles?"
                  className={inputClass(!!errors.backstory)}
                />
              </Field>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <Field
                label="Your character witnesses a robbery. Walk us through how they react, in character."
                error={errors.scenarioConflict?.message}
              >
                <textarea
                  {...register("scenarioConflict")}
                  rows={5}
                  className={inputClass(!!errors.scenarioConflict)}
                />
              </Field>
              <Field
                label="Explain the New Life Rule in your own words and why it matters."
                error={errors.scenarioRules?.message}
              >
                <textarea
                  {...register("scenarioRules")}
                  rows={5}
                  className={inputClass(!!errors.scenarioRules)}
                />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        {submitError && (
          <p className="mt-6 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
            {submitError}
          </p>
        )}

        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="text-sm text-haze hover:text-white disabled:opacity-0 transition-colors"
          >
            Back
          </button>

          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center rounded-full bg-neon-purple px-7 py-3 font-medium text-white shadow-neon hover:bg-neon-violet transition-all"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-neon-purple px-7 py-3 font-medium text-white shadow-neon hover:bg-neon-violet transition-all disabled:opacity-70"
            >
              {submitting && <Loader2 className="animate-spin" size={16} />}
              {submitting ? "Submitting…" : "Submit application"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border ${
    hasError ? "border-red-500/60" : "border-white/10"
  } bg-panel/60 px-4 py-3 text-sm text-white placeholder:text-haze/70 focus:outline-none focus:border-neon-purple/60 focus:shadow-neon transition-all`;
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-white/85 mb-2">{label}</span>
      {children}
      <div className="mt-1.5 flex justify-between text-xs">
        <span className="text-haze">{hint}</span>
        {error && <span className="text-red-400">{error}</span>}
      </div>
    </label>
  );
}
