import type { Metadata } from "next";
import { getPackages } from "@/lib/tebex";
import StoreGrid from "@/components/StoreGrid";

export const metadata: Metadata = {
  title: "Store",
  description:
    "VIP queue priority, custom vehicles, and cosmetics for Back To LA — purchase without leaving the site.",
};

export default async function StorePage() {
  const packages = await getPackages();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <p className="font-mono text-xs tracking-[0.2em] text-neon-purple uppercase">
        Support the city
      </p>
      <h1 className="mt-4 font-display font-700 text-4xl sm:text-5xl text-white">Store</h1>
      <p className="mt-4 text-haze max-w-lg">
        Every purchase funds server infrastructure and staff tools. Checkout happens right here
        — no redirects to another site.
      </p>

      <div className="mt-14">
        <StoreGrid packages={packages} />
      </div>
    </div>
  );
}
