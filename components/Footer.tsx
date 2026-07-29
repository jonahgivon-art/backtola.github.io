import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-white text-sm tracking-wide">
            BACK TO <span className="text-neon-purple">LA</span>
          </p>
          <p className="text-xs text-haze mt-1">
            Independent GTA V roleplay community. Not affiliated with Take-Two Interactive or
            Rockstar Games.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-haze">
          <Link href="/rules" className="hover:text-white transition-colors">Rules</Link>
          <Link href="/apply" className="hover:text-white transition-colors">Apply</Link>
          <Link href="/store" className="hover:text-white transition-colors">Store</Link>
          <Link href="/community" className="hover:text-white transition-colors">Community</Link>
        </div>

        <p className="text-xs text-haze">
          &copy; {new Date().getFullYear()} Back To LA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
