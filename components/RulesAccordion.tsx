"use client";

import { useMemo, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Search } from "lucide-react";
import { ruleCategories } from "@/lib/rules-data";

export default function RulesAccordion() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ruleCategories;

    return ruleCategories
      .map((cat) => ({
        ...cat,
        entries: cat.entries.filter(
          (e) =>
            e.title.toLowerCase().includes(q) || e.body.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.entries.length > 0);
  }, [query]);

  return (
    <div>
      <div className="relative mb-10">
        <Search
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-haze"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search rules and lore…"
          className="w-full rounded-full border border-white/10 bg-panel/60 pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-haze focus:outline-none focus:border-neon-purple/60 focus:shadow-neon transition-all"
        />
      </div>

      {filtered.length === 0 && (
        <p className="text-haze text-sm">No rules matched “{query}”. Try another term.</p>
      )}

      <div className="space-y-10">
        {filtered.map((cat) => (
          <div key={cat.id}>
            <h2 className="font-display text-lg text-neon-purple mb-3">{cat.label}</h2>
            <Accordion.Root type="multiple" className="space-y-2.5">
              {cat.entries.map((entry) => (
                <Accordion.Item
                  key={entry.id}
                  value={entry.id}
                  className="rounded-xl border border-white/10 bg-zinc-900/60 overflow-hidden data-[state=open]:border-neon-purple/40 data-[state=open]:shadow-neon transition-all"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between px-5 py-4 text-left">
                      <span className="text-sm sm:text-base text-white/90 font-medium">
                        {entry.title}
                      </span>
                      <ChevronDown
                        size={17}
                        className="shrink-0 text-haze transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-neon-purple"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-5 pb-4 text-sm text-haze leading-relaxed">
                    {entry.body}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        ))}
      </div>
    </div>
  );
}
