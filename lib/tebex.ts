const WEBSTORE_ID = process.env.NEXT_PUBLIC_TEBEX_WEBSTORE_ID || "your-webstore-identifier";
const BASE_URL = "https://headless.tebex.io/api/accounts";

export type TebexPackage = {
  id: number;
  name: string;
  description: string;
  image: string | null;
  type: "single" | "subscription";
  base_price: number;
  sales_tax: number;
  total_price: number;
  currency: string;
  category: { id: number; name: string } | null;
};

/**
 * Fetches all active store packages for this webstore.
 * Falls back to an empty array if the Tebex account isn't configured yet,
 * so the storefront still renders during development.
 */
export async function getPackages(): Promise<TebexPackage[]> {
  try {
    const res = await fetch(`${BASE_URL}/${WEBSTORE_ID}/packages`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) return [];

    const json = await res.json();
    return (json?.data ?? []) as TebexPackage[];
  } catch {
    return [];
  }
}

/**
 * Creates a Tebex basket and returns its identifier, used client-side
 * to launch the embedded checkout overlay.
 */
export async function createBasket(): Promise<string | null> {
  try {
    const res = await fetch(`${BASE_URL}/${WEBSTORE_ID}/baskets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        complete_url: typeof window !== "undefined" ? `${window.location.origin}/store?success=1` : undefined,
        cancel_url: typeof window !== "undefined" ? `${window.location.origin}/store` : undefined,
        complete_auto_redirect: true,
      }),
    });

    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.ident ?? null;
  } catch {
    return null;
  }
}

export async function addPackageToBasket(basketIdent: string, packageId: number) {
  return fetch(`${BASE_URL}/${WEBSTORE_ID}/baskets/${basketIdent}/packages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ package_id: packageId, quantity: 1 }),
  });
}
