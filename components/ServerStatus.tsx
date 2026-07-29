"use client";

import { useEffect, useState } from "react";

type Status = {
  online: boolean;
  clients: number;
  maxClients: number;
  hostname: string;
};

const SERVER_CODE = process.env.NEXT_PUBLIC_FIVEM_SERVER_CODE || "your_server_code";

export default function ServerStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchStatus() {
      try {
        const res = await fetch(
          `https://servers-frontend.fivem.net/api/servers/single/${SERVER_CODE}`,
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("offline");
        const data = await res.json();
        if (cancelled) return;
        setStatus({
          online: true,
          clients: data?.Data?.clients ?? 0,
          maxClients: data?.Data?.sv_maxclients ?? 0,
          hostname: data?.Data?.hostname ?? "Back To LA",
        });
      } catch {
        if (!cancelled) setStatus({ online: false, clients: 0, maxClients: 0, hostname: "" });
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm px-4 py-2">
      <span className="relative flex h-2.5 w-2.5">
        {!loading && status?.online && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
            loading
              ? "bg-haze"
              : status?.online
              ? "bg-emerald-400"
              : "bg-red-500"
          }`}
        />
      </span>
      <span className="font-mono text-xs sm:text-sm text-haze">
        {loading
          ? "Checking status…"
          : status?.online
          ? `${status.clients}/${status.maxClients} online now`
          : "Server offline"}
      </span>
    </div>
  );
}
