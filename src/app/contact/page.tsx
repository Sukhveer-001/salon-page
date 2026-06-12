// app/contact/page.tsx

import Navbar from "../components/Navbar";
import Link from "next/link";
export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f1eb] text-[#1d1a17]">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 h-[320px] w-[320px] md:h-[520px] md:w-[520px] rounded-full bg-[#f1d6c8]/40 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] md:h-[460px] md:w-[460px] rounded-full bg-[#d9c7ff]/20 blur-3xl" />

      <Navbar />

      {/* Hero */}
      <section className="relative z-10 px-5 pt-14 pb-16 sm:px-8 lg:px-16 lg:pt-20 lg:pb-20">
        <div className="max-w-5xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur-xl shadow-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

            <span className="text-[11px] sm:text-sm tracking-wide">
              Personalized luxury consultation
            </span>
          </div>

          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-black/40 sm:text-sm">
            Contact Veloura
          </p>

          <h1 className="text-[3.2rem] leading-[0.92] font-black tracking-tight sm:text-[4.5rem] md:text-[6rem] xl:text-[7rem]">
            Let’s create
            <br />
            your signature
            <br />
            glow.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-black/55 sm:text-lg md:mt-8">
            From private consultations to luxury bridal experiences, every
            appointment begins with understanding your vision, energy, and
            aesthetic.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          {/* Form */}
          <div className="overflow-hidden rounded-[30px] border border-white/50 bg-white/70 p-6 shadow-2xl backdrop-blur-2xl sm:rounded-[40px] sm:p-8 lg:p-10">
            <div className="mb-8">
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-black/40 sm:text-sm">
                Book Consultation
              </p>

              <h2 className="text-3xl font-black leading-tight sm:text-4xl">
                Tell us about
                <br />
                your vision.
              </h2>
            </div>

            <form className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-black/60">
                    First Name
                  </label>

                  <input
                    type="text"
                    placeholder="Sophia"
                    className="w-full rounded-2xl border border-black/10 bg-white/70 px-5 py-4 outline-none backdrop-blur-xl transition focus:border-black/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-black/60">
                    Last Name
                  </label>

                  <input
                    type="text"
                    placeholder="Williams"
                    className="w-full rounded-2xl border border-black/10 bg-white/70 px-5 py-4 outline-none backdrop-blur-xl transition focus:border-black/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-black/60">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-black/10 bg-white/70 px-5 py-4 outline-none backdrop-blur-xl transition focus:border-black/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-black/60">
                  Desired Service
                </label>

                <select className="w-full rounded-2xl border border-black/10 bg-white/70 px-5 py-4 outline-none backdrop-blur-xl transition focus:border-black/20">
                  <option>Hair Sculpting</option>
                  <option>Luxury Facial</option>
                  <option>Bridal Makeup</option>
                  <option>Hair Color</option>
                  <option>Skin Therapy</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-black/60">
                  Your Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Tell us about your preferred look, occasion, aesthetic, or any details..."
                  className="w-full resize-none rounded-2xl border border-black/10 bg-white/70 px-5 py-4 outline-none backdrop-blur-xl transition focus:border-black/20"
                />
              </div>

              <button className="w-full rounded-full bg-[#1d1a17] px-8 py-4 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-[1.02] sm:w-fit">
                Reserve Consultation
              </button>
            </form>
          </div>

          {/* Right Info */}
          <div className="flex flex-col gap-6">
            {/* Image Card */}
            <div className="relative overflow-hidden rounded-[30px] border border-white/40 bg-white/60 shadow-2xl backdrop-blur-2xl sm:rounded-[40px]">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1400&auto=format&fit=crop"
                alt="Salon"
                className="h-[320px] w-full object-cover sm:h-[420px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="rounded-3xl border border-white/20 bg-white/15 p-5 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                    Veloura Studio
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-white">
                    Quiet luxury,
                    <br />
                    designed personally.
                  </h3>
                </div>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  title: "Studio Hours",
                  content: "Mon — Sat\n10:00 AM — 8:00 PM",
                },
                {
                  title: "Location",
                  content: "Luxury Avenue,\nNew York City",
                },
                {
                  title: "Contact",
                  content: "+1 (800) 458 9032\nhello@veloura.com",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-[28px] border border-white/50 bg-white/70 p-6 shadow-xl backdrop-blur-xl"
                >
                  <p className="mb-3 text-xs uppercase tracking-[0.25em] text-black/40">
                    {item.title}
                  </p>

                  <h3 className="whitespace-pre-line text-2xl font-black leading-relaxed">
                    {item.content}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-24">
        <div className="relative overflow-hidden rounded-[30px] bg-[#1d1a17] p-8 text-white sm:rounded-[40px] sm:p-12 md:p-16">
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40 sm:text-sm">
                Luxury Experience
              </p>

              <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                Beauty begins
                <br />
                with atmosphere.
              </h2>
            </div>
            <Link href="/gallery">
              <button className="w-full rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-2xl transition-transform hover:scale-105 sm:w-fit sm:px-10 sm:py-5 sm:text-base">
                Explore Gallery
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
