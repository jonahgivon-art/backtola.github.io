import Hero from "@/components/Hero";
import Link from "next/link";
import { ShieldCheck, MapPinned, ScrollText, ShoppingBag, ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: ScrollText,
    title: "Deep-Rooted Lore",
    desc: "Six districts, three rival factions, and a decade of city history shape every storyline you step into.",
    href: "/rules",
    cta: "Read the rules",
    accent: "text-neon-purple",
    ring: "hover:border-neon-purple/50 hover:shadow-neon",
  },
  {
    icon: ShieldCheck,
    title: "Vetted Allowlist",
    desc: "A short application keeps the city full of committed roleplayers, not bystanders.",
    href: "/apply",
    cta: "Start application",
    accent: "text-neon-pink",
    ring: "hover:border-neon-pink/50 hover:shadow-neon-pink",
  },
  {
    icon: ShoppingBag,
    title: "In-World Store",
    desc: "VIP queue priority, custom vehicles, and cosmetics — checkout without ever leaving the site.",
    href: "/store",
    cta: "Browse the store",
    accent: "text-neon-cyan",
    ring: "hover:border-neon-cyan/50 hover:shadow-neon-cyan",
  },
  {
    icon: MapPinned,
    title: "Living City Map",
    desc: "Track safe zones, precincts, and player-owned businesses on our custom Los Angeles map.",
    href: "/community",
    cta: "Open the map",
    accent: "text-neon-amber",
    ring: "hover:border-neon-amber/50",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-neon-purple uppercase">
            Why Back To LA
          </p>
          <h2 className="mt-4 font-display font-700 text-3xl sm:text-4xl text-white">
            Built for players who take the city seriously.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map(({ icon: Icon, title, desc, href, cta, accent, ring }) => (
            <Link
              key={title}
              href={href}
              className={`group relative rounded-2xl border border-white/10 bg-panel/60 p-7 transition-all duration-300 ${ring}`}
            >
              <Icon className={`${accent}`} size={26} strokeWidth={1.75} />
              <h3 className="mt-5 font-display text-xl text-white">{title}</h3>
              <p className="mt-2 text-sm text-haze leading-relaxed">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-white/80 group-hover:gap-2 transition-all">
                {cta} <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 sm:px-8 pb-28">
        <div className="rounded-3xl border border-neon-purple/25 bg-gradient-to-br from-panel to-midnight p-10 sm:p-14 text-center overflow-hidden relative">
          <div className="absolute inset-0 bg-city-glow" />
          <div className="relative">
            <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">
              Your story starts on the 101.
            </h2>
            <p className="mt-4 text-haze max-w-lg mx-auto">
              Submit your application, link your Discord, and get vetted by our staff team
              within 48 hours.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/apply"
                className="inline-flex items-center rounded-full bg-neon-purple px-7 py-3.5 font-medium text-white shadow-neon hover:bg-neon-violet transition-all"
              >
                Apply for Allowlist
              </Link>
              <a
                href="https://discord.gg/your-invite"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-medium text-white/90 hover:border-neon-purple/60 hover:text-white transition-colors"
              >
                Join Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
