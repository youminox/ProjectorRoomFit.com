"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/calculator", label: "Throw Calculator" },
    { href: "/gear", label: "Best Projectors & Gear" },
    { href: "/guides", label: "Measurement Guides" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5dfd3] bg-[#faf8f4]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#171a1c] sm:text-xl"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#171a1c] text-xs font-extrabold text-[#f5b747]">
            PRF
          </span>
          <span>{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#3f4448] transition-colors hover:text-[#171a1c]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#calculator"
            className="rounded-full bg-[#171a1c] px-4 py-2 text-xs font-semibold text-[#faf8f4] transition hover:bg-[#2d3236]"
          >
            Check Your Room
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex items-center rounded-lg border border-[#d9d1c3] px-3 py-1.5 text-xs font-semibold text-[#171a1c] md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#e5dfd3] bg-[#faf8f4] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#171a1c]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
