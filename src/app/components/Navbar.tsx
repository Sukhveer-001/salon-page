"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 px-5 py-6 sm:px-8 lg:px-16">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-black tracking-[0.25em] uppercase sm:text-xl md:text-2xl"
        >
          Veloura
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 text-sm font-medium tracking-wide lg:flex">
          <Link href="/" className="transition hover:opacity-60">
            Home
          </Link>

          <Link href="/services" className="transition hover:opacity-60">
            Services
          </Link>

          <Link href="/gallery" className="transition hover:opacity-60">
            Gallery
          </Link>

          <Link href="/contact" className="transition hover:opacity-60">
            Contact
          </Link>
        </nav>

        {/* Desktop Button */}
        <Link
          href="/contact"
          className="hidden rounded-full bg-[#1e1a17] px-5 py-2.5 text-sm tracking-wide text-white transition-transform hover:scale-105 sm:block"
        >
          Book Session
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 backdrop-blur-xl lg:hidden"
        >
          <div className="relative h-5 w-5">
            <span
              className={`absolute left-0 top-1 h-[2px] w-5 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? "top-2.5 rotate-45" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-2.5 h-[2px] w-5 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-4 h-[2px] w-5 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? "top-2.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          menuOpen ? "mt-5 max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-3 rounded-3xl border border-white/50 bg-white/70 p-4 shadow-2xl backdrop-blur-xl">
          <Link
            href="/"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            href="/services"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>

          <Link
            href="/gallery"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
            onClick={() => setMenuOpen(false)}
          >
            Gallery
          </Link>

          <Link
            href="/contact"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>

          <Link
            href="/contact"
            className="mt-2 inline-block rounded-2xl bg-[#1e1a17] px-5 py-3 text-center text-sm font-medium text-white transition hover:scale-[1.02]"
            onClick={() => setMenuOpen(false)}
          >
            Book Session
          </Link>
        </div>
      </div>
    </header>
  );
}