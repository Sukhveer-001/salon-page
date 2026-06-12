// app/gallery/page.tsx

import Navbar from "../components/Navbar";
import Link from "next/link";
export default function GalleryPage() {
  const gallery = [
    {
      title: "Editorial Hair Styling",
      category: "Hair Artistry",
      image:
        "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Luxury Skin Ritual",
      category: "Skin Therapy",
      image:
        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Soft Glam Bridal",
      category: "Bridal Beauty",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Modern Beauty Studio",
      category: "Studio",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Glow Therapy",
      category: "Facial Ritual",
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Luxury Color Finish",
      category: "Hair Color",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f1eb] text-[#1d1a17]">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 h-[320px] w-[320px] md:h-[500px] md:w-[500px] rounded-full bg-[#f1d6c8]/40 blur-3xl" />

      <div className="absolute right-0 top-40 h-[300px] w-[300px] md:h-[450px] md:w-[450px] rounded-full bg-[#d9c7ff]/20 blur-3xl" />
      <Navbar />
      {/* Hero */}
      <section className="relative z-10 px-5 pt-16 pb-16 sm:px-8 lg:px-16 lg:pt-20 lg:pb-20">
        <div className="max-w-6xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur-xl shadow-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

            <span className="text-[11px] sm:text-sm tracking-wide">
              Curated beauty portfolio
            </span>
          </div>

          <h1 className="text-[3.2rem] leading-[0.92] font-black tracking-tight sm:text-[4.5rem] md:text-[6rem] xl:text-[7rem]">
            Moments of
            <br />
            beauty &
            <br />
            atmosphere.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-black/55 sm:text-lg md:mt-8">
            A cinematic collection of luminous skin, sculpted hair, editorial
            styling, and luxury beauty rituals designed with modern elegance.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16">
        {/* MOBILE LAYOUT */}
        <div className="grid grid-cols-1 gap-5 md:hidden">
          {gallery.map((item, i) => (
            <div
              key={i}
              className="group relative h-[420px] overflow-hidden rounded-[30px] border border-white/40 bg-white/60 shadow-2xl backdrop-blur-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-between p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="rounded-full border border-white/20 bg-white/20 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white backdrop-blur-md">
                    {item.category}
                  </div>

                  <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-lg text-white backdrop-blur-md transition-transform hover:rotate-12">
                    ↗
                  </button>
                </div>

                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-white/60">
                    Veloura Gallery
                  </p>

                  <h2 className="max-w-sm text-3xl font-black leading-tight text-white">
                    {item.title}
                  </h2>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP MASONRY */}
        <div className="hidden md:grid md:grid-cols-12 md:auto-rows-[220px] md:gap-6">
          {gallery.map((item, i) => {
            const layouts = [
              "md:col-span-7 md:row-span-2",
              "md:col-span-5",
              "md:col-span-5",
              "md:col-span-7",
              "md:col-span-4",
              "md:col-span-8",
            ];

            return (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-[38px] border border-white/40 bg-white/60 shadow-2xl backdrop-blur-2xl ${layouts[i]}`}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Shine */}
                <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">
                  <div className="absolute -left-40 top-0 h-full w-40 translate-x-[500px] rotate-12 bg-white/20 blur-2xl transition-transform duration-1000" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-start justify-between">
                    <div className="rounded-full border border-white/20 bg-white/20 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white backdrop-blur-md">
                      {item.category}
                    </div>

                    <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/15 text-xl text-white backdrop-blur-md transition-transform hover:rotate-12">
                      ↗
                    </button>
                  </div>

                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/60">
                      Veloura Gallery
                    </p>

                    <h2 className="max-w-md text-3xl font-black leading-tight text-white lg:text-4xl">
                      {item.title}
                    </h2>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quote Section */}
      <section className="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-24">
        <div className="relative overflow-hidden rounded-[30px] bg-[#1d1a17] p-8 text-white sm:rounded-[42px] sm:p-12 md:p-20">
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 max-w-5xl">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/40 sm:text-sm">
              Veloura Philosophy
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              Beauty isn’t made.
              <br />
              It’s revealed through
              <br />
              light, texture, and emotion.
            </h2>

            <Link href="/services">
              <button className="mt-10 w-full rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-2xl transition-transform hover:scale-105 sm:mt-12 sm:w-fit">
                Explore Services
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
