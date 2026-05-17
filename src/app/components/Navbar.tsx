'use client'

import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative z-50 px-5 py-6 sm:px-8 lg:px-16">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-lg font-black tracking-[0.25em] uppercase sm:text-xl md:text-2xl">
          Veloura
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10 text-sm font-medium tracking-wide">
          <a href="/" className="transition hover:opacity-60">
            Home
          </a>

          <a href="/services" className="transition hover:opacity-60">
            Services
          </a>

          <a href="/gallery" className="transition hover:opacity-60">
            Gallery
          </a>

          <a href="/contact" className="transition hover:opacity-60">
            Contact
          </a>
        </nav>

        {/* Desktop Button */}
        <button className="hidden sm:block rounded-full bg-[#1e1a17] px-5 py-2.5 text-sm tracking-wide text-white transition-transform hover:scale-105">
          Book Session
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 backdrop-blur-xl lg:hidden"
        >
          <div className="relative h-5 w-5">
            <span
              className={`absolute left-0 top-1 h-[2px] w-5 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? 'rotate-45 top-2.5' : ''
              }`}
            />

            <span
              className={`absolute left-0 top-2.5 h-[2px] w-5 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />

            <span
              className={`absolute left-0 top-4 h-[2px] w-5 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? '-rotate-45 top-2.5' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          menuOpen
            ? 'max-h-[400px] opacity-100 mt-5'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-3 rounded-3xl border border-white/50 bg-white/70 p-4 backdrop-blur-xl shadow-2xl">
          <a
            href="/"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
          >
            Home
          </a>

          <a
            href="/services"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
          >
            Services
          </a>

          <a
            href="/gallery"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
          >
            Gallery
          </a>

          <a
            href="/contact"
            className="rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-black/5"
          >
            Contact
          </a>

          <button className="mt-2 rounded-2xl bg-[#1e1a17] px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.02]">
            Book Session
          </button>
        </div>
      </div>
    </header>
  )
}