import type { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Community Hub",
  description:
    "Explore the Back To LA city map and follow live city announcements from Discord.",
};

const CommunityMap = dynamic(() => import("@/components/CommunityMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[560px] w-full rounded-2xl border border-white/10 bg-panel/40 animate-pulse" />
  ),
});

const WIDGETBOT_SERVER = process.env.NEXT_PUBLIC_WIDGETBOT_SERVER_ID || "your-server-id";
const WIDGETBOT_CHANNEL = process.env.NEXT_PUBLIC_WIDGETBOT_CHANNEL_ID || "your-channel-id";

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <p className="font-mono text-xs tracking-[0.2em] text-neon-purple uppercase">
        The city, live
      </p>
      <h1 className="mt-4 font-display font-700 text-4xl sm:text-5xl text-white">
        Community Hub
      </h1>
      <p className="mt-4 text-haze max-w-lg">
        Track safe zones, precincts, and player-owned businesses across Los Angeles, and keep an
        eye on live city announcements while you play.
      </p>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="font-display text-lg text-white mb-4">City Map</h2>
          <CommunityMap />
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-haze">
            <LegendDot color="#22d3ee" label="Police" />
            <LegendDot color="#a855f7" label="Safe zone" />
            <LegendDot color="#f5b942" label="Business" />
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg text-white mb-4">City Announcements</h2>
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-neon h-[560px]">
            <iframe
              title="Back To LA — City Announcements"
              src={`https://e.widgetbot.io/channels/${WIDGETBOT_SERVER}/${WIDGETBOT_CHANNEL}?theme=dark`}
              width="100%"
              height="100%"
              style={{ border: "none" }}
              allow="clipboard-write; fullscreen"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
      {label}
    </span>
  );
}
