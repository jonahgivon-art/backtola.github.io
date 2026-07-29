"use client";

import { useState } from "react";
import Script from "next/script";
import Image from "next/image";
import { Loader2, ShoppingCart } from "lucide-react";
import { createBasket, addPackageToBasket, type TebexPackage } from "@/lib/tebex";

declare global {
  interface Window {
    Tebex?: {
      checkout: {
        init: (opts: { ident: string; theme?: string; colors?: unknown[] }) => void;
        launch: () => void;
        on: (event: string, cb: (...args: unknown[]) => void) => void;
      };
    };
  }
}

export default function StoreGrid({ packages }: { packages: TebexPackage[] }) {
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [scriptReady, setScriptReady] = useState(false);

  async function handleBuy(pkg: TebexPackage) {
    setLoadingId(pkg.id);
    try {
      const ident = await createBasket();
      if (!ident) throw new Error("Could not start checkout.");
      await addPackageToBasket(ident, pkg.id);

      if (scriptReady && window.Tebex) {
        window.Tebex.checkout.init({ ident, theme: "dark" });
        window.Tebex.checkout.launch();
      } else {
        window.open(`https://pay.tebex.io/${ident}`, "_blank", "noopener,noreferrer");
      }
    } catch {
      alert("Something went wrong opening checkout. Please try again.");
    } finally {
      setLoadingId(null);
    }
  }

  if (packages.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-panel/40 p-12 text-center">
        <p className="text-haze">
          The store isn&apos;t connected yet. Add your Tebex webstore identifier to{" "}
          <code className="text-neon-purple">NEXT_PUBLIC_TEBEX_WEBSTORE_ID</code> to load
          packages here.
        </p>
      </div>
    );
  }

  return (
    <>
      <Script
        src="https://js.tebex.io/v/1.js"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="group rounded-2xl border border-white/10 bg-panel/60 overflow-hidden hover:border-neon-purple/40 hover:shadow-neon transition-all"
          >
            <div className="relative h-40 w-full bg-dusk">
              {pkg.image ? (
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-haze">
                  <ShoppingCart size={28} />
                </div>
              )}
            </div>

            <div className="p-5">
              {pkg.category && (
                <p className="text-[11px] uppercase tracking-widest text-neon-purple/80 mb-1">
                  {pkg.category.name}
                </p>
              )}
              <h3 className="font-display text-lg text-white">{pkg.name}</h3>
              <p
                className="mt-1.5 text-sm text-haze line-clamp-2"
                dangerouslySetInnerHTML={{ __html: pkg.description }}
              />

              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-white">
                  {pkg.currency} {pkg.total_price.toFixed(2)}
                  {pkg.type === "subscription" && (
                    <span className="text-haze text-xs">/mo</span>
                  )}
                </span>
                <button
                  onClick={() => handleBuy(pkg)}
                  disabled={loadingId === pkg.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/40 px-4 py-2 text-xs font-medium text-neon-purple hover:bg-neon-purple hover:text-white transition-all disabled:opacity-60"
                >
                  {loadingId === pkg.id && <Loader2 className="animate-spin" size={13} />}
                  {loadingId === pkg.id ? "Opening…" : "Purchase"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
