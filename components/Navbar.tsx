"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/rules", label: "Rules & Lore" },
  { href: "/apply", label: "Allowlist" },
  { href: "/store", label: "Store" },
  { href: "/community", label: "Community" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-midnight/85 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-display font-700 text-lg tracking-tight text-white">
          BACK TO <span className="text-neon-purple text-glow-purple">LA</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm text-haze">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href="fivem://connect/your-server-ip"
          className="hidden md:inline-flex items-center rounded-full bg-neon-purple/10 border border-neon-purple/40 px-4 py-2 text-sm font-medium text-neon-purple hover:bg-neon-purple/20 hover:shadow-neon transition-all"
        >
          Join Server
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-midnight/95 backdrop-blur-md border-b border-white/5 px-5 pb-6 pt-2">
          <ul className="flex flex-col gap-4 text-haze">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="fivem://connect/your-server-ip"
            className="mt-4 inline-flex items-center rounded-full bg-neon-purple/10 border border-neon-purple/40 px-4 py-2 text-sm font-medium text-neon-purple"
          >
            Join Server
          </a>
        </div>
      )}
    </header>
  );
}
