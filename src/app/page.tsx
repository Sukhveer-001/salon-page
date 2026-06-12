import Navbar from "../app/components/Navbar";
import Link from "next/link";

export default function LuxeSalonLanding() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f6f1eb] text-[#1e1a17]">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 h-[320px] w-[320px] md:h-[500px] md:w-[500px] rounded-full bg-[#d9b8a6]/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[280px] w-[280px] md:h-[400px] md:w-[400px] rounded-full bg-[#ceb3ff]/20 blur-3xl" />

      <Navbar />
      {/* Hero */}
      <section className="relative z-10 px-5 pb-20 pt-6 sm:px-8 lg:px-16 lg:pt-10 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur-md shadow-sm">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

              <span className="text-[11px] sm:text-sm tracking-wide">
                Luxury beauty experience in every detail
              </span>
            </div>

            <h2 className="text-[3.2rem] leading-[0.92] font-black tracking-tight sm:text-[4.5rem] md:text-[6rem] xl:text-[7rem]">
              Beauty,
              <br />
              softly
              <br />
              redefined.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-black/60 sm:text-lg md:mt-8">
              A modern salon experience crafted with cinematic interiors,
              premium skincare rituals, precision hair artistry, and an
              atmosphere that feels like quiet luxury.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap md:mt-10">
              <Link href="/services">
                <button className="rounded-full bg-[#1e1a17] px-7 py-4 text-sm font-medium text-white shadow-xl transition-transform hover:scale-105 sm:px-8">
                  Explore Services
                </button>
              </Link>
              <Link href="/gallery">
                <button className="rounded-full border border-black/10 bg-white/80 px-7 py-4 text-sm font-medium backdrop-blur-md shadow-lg transition hover:bg-white sm:px-8">
                  View Gallery
                </button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-black/10 pt-8 sm:mt-16">
              {[
                {
                  value: "12k+",
                  label: "Happy Clients",
                },
                {
                  value: "4.9",
                  label: "Client Rating",
                },
                {
                  value: "8",
                  label: "Signature Rituals",
                },
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="text-2xl font-black sm:text-3xl md:text-4xl">
                    {item.value}
                  </h3>

                  <p className="mt-1 text-[10px] uppercase tracking-wider text-black/50 sm:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative order-1 lg:order-2">
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[#f2d3c2] blur-2xl opacity-70 sm:h-40 sm:w-40" />

            <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] border border-white/50 bg-white/70 shadow-2xl backdrop-blur-xl">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
                alt="Salon"
                className="h-[420px] w-full object-cover sm:h-[540px] md:h-[680px]"
              />

              {/* Overlay Card */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6">
                <div className="flex items-center justify-between rounded-2xl sm:rounded-3xl border border-white/40 bg-white/70 p-4 backdrop-blur-xl shadow-xl sm:p-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-black/40 sm:text-xs">
                      Featured Ritual
                    </p>

                    <h3 className="mt-1 text-lg font-bold sm:text-2xl">
                      Velvet Glow Facial
                    </h3>
                  </div>

                  <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e1a17] text-lg text-white transition-transform hover:rotate-12 sm:h-14 sm:w-14 sm:text-xl">
                    ↗
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            {/* <div className=" -bottom-6 left-1/2 w-[90%] -translate-x-1/2 rounded-3xl border border-white/50 bg-white/80 p-4 shadow-2xl backdrop-blur-xl sm:left-0 sm:w-64 sm:translate-x-0 lg:-left-8 lg:bottom-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3dfd2] text-xl sm:h-14 sm:w-14 sm:text-2xl">
                  ✨
                </div>

                <div>
                  <h4 className="text-sm font-bold sm:text-base">
                    Skin Therapy
                  </h4>

                  <p className="text-xs text-black/50 sm:text-sm">
                    Personalized luxury treatments
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-black/40 sm:text-sm">
              Signature Services
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Crafted for elegance.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-black/50 sm:text-base">
            Every service is designed with a balance of artistry, comfort, and
            modern aesthetics.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              title: "Hair Sculpting",
              desc: "Luxury cuts, styling, and glossy treatments tailored to your features.",
              image:
                "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000&auto=format&fit=crop",
            },
            {
              title: "Skin Rituals",
              desc: "Hydrating facials and premium skincare for luminous texture.",
              image:
                "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1000&auto=format&fit=crop",
            },
            {
              title: "Bridal Studio",
              desc: "Elegant makeup artistry crafted for timeless photographs.",
              image:
                "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1000&auto=format&fit=crop",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-[28px] border border-white/50 bg-white/70 shadow-xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-72 xl:h-80"
                />
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold sm:text-2xl">
                    {item.title}
                  </h3>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e1a17] text-white transition-transform group-hover:rotate-45">
                    +
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-black/55 sm:text-base">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-16">
        <div className="relative overflow-hidden rounded-[32px] bg-[#1e1a17] p-8 text-white sm:rounded-[40px] sm:p-12 md:p-16">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40 sm:text-sm">
                Reserve your glow
              </p>

              <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                Beauty is a feeling.
                <br />
                We design that feeling.
              </h2>
            </div>
<Link href="/contact">
              <button className="w-full rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-2xl transition-transform hover:scale-105 sm:w-fit sm:px-10 sm:py-5 sm:text-base">
                Book Appointment
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
