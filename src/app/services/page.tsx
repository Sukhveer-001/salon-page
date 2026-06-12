import Navbar from "../components/Navbar";
import Link from "next/link";
export default function ServicesPage() {
  const services = [
    {
      category: "Hair Artistry",
      title: "Signature Hair Sculpt",
      price: "$120",
      duration: "90 min",
      description:
        "Precision cutting, styling, and texture balancing crafted to elevate facial structure and movement.",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
    },
    {
      category: "Skin Therapy",
      title: "Velvet Glow Facial",
      price: "$95",
      duration: "60 min",
      description:
        "Deep hydration and skin revitalization using luxury serums and sculpting massage techniques.",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    },
    {
      category: "Color Studio",
      title: "Dimensional Hair Color",
      price: "$180",
      duration: "2 hrs",
      description:
        "Rich layered tones designed for natural depth, shine, and seamless luxury finishes.",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      category: "Bridal Beauty",
      title: "Editorial Bridal Makeup",
      price: "$240",
      duration: "3 hrs",
      description:
        "Soft-glam artistry crafted for timeless elegance under both sunlight and camera flash.",
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f1eb] text-[#1d1a17]">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 h-[320px] w-[320px] md:h-[500px] md:w-[500px] rounded-full bg-[#f1d6c8]/40 blur-3xl" />

      <div className="absolute right-0 top-40 h-[280px] w-[280px] md:h-[400px] md:w-[400px] rounded-full bg-[#d9c7ff]/20 blur-3xl" />
      <Navbar />
      {/* Hero */}
      <section className="relative z-10 px-5 pt-16 pb-16 sm:px-8 lg:px-16 lg:pt-20 lg:pb-24">
        <div className="max-w-5xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur-md shadow-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

            <span className="text-[11px] sm:text-sm tracking-wide">
              Luxury beauty experiences
            </span>
          </div>

          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-black/40 sm:text-sm">
            Luxury Services
          </p>

          <h1 className="text-[3.3rem] leading-[0.92] font-black tracking-tight sm:text-[4.5rem] md:text-[6rem] xl:text-[7rem]">
            Crafted beauty
            <br />
            experiences.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-black/55 sm:text-lg md:mt-8">
            Designed with editorial elegance and precision artistry, each
            service is tailored to create a refined and deeply personal luxury
            experience.
          </p>
        </div>
      </section>

      {/* Featured Section */}
      <section className="relative z-10 px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="grid overflow-hidden rounded-[30px] border border-white/40 bg-white/60 shadow-2xl backdrop-blur-2xl lg:grid-cols-2 lg:rounded-[40px]">
          {/* Image */}
          <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[580px]">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1400&auto=format&fit=crop"
              alt="Featured"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <div className="mb-6 inline-flex w-fit rounded-full bg-[#1d1a17] px-4 py-2 text-xs sm:text-sm tracking-wide text-white">
              Most Loved Ritual
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              The Velvet
              <br />
              Renewal Therapy
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-black/60 sm:text-base lg:mt-6 lg:text-lg">
              A layered luxury skin ritual combining exfoliation, hydration,
              sculpting massage, and luminous finishing treatments for a radiant
              cinematic glow.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-6 lg:mt-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/40 sm:text-xs">
                  Duration
                </p>

                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">90 min</h3>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/40 sm:text-xs">
                  Starting At
                </p>

                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">$150</h3>
              </div>
            </div>

            <button className="mt-8 w-full rounded-full bg-[#1d1a17] px-7 py-4 text-sm font-medium text-white shadow-xl transition-transform hover:scale-105 sm:w-fit sm:px-8 lg:mt-12">
              Reserve Experience
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-[28px] border border-white/50 bg-white/70 shadow-xl backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 lg:rounded-[36px]"
            >
              {/* Image */}
              <div className="relative h-[280px] overflow-hidden sm:h-[340px] lg:h-[360px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                <div className="absolute left-4 top-4 rounded-full bg-white/80 px-4 py-2 text-[11px] font-medium backdrop-blur-md sm:left-6 sm:top-6 sm:text-sm">
                  {service.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-7 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black leading-tight sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-black/55 sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <button className="flex h-11 w-11 min-w-11 items-center justify-center rounded-full bg-[#1d1a17] text-lg text-white transition-transform group-hover:rotate-45 sm:h-12 sm:w-12">
                    +
                  </button>
                </div>

                {/* Bottom Meta */}
                <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5 sm:mt-8 sm:pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-black/40 sm:text-xs">
                      Price
                    </p>

                    <h4 className="mt-1 text-xl font-bold sm:text-2xl">
                      {service.price}
                    </h4>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-black/40 sm:text-xs">
                      Time
                    </p>

                    <h4 className="mt-1 text-xl font-bold sm:text-2xl">
                      {service.duration}
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-24">
        <div className="relative overflow-hidden rounded-[30px] bg-[#1d1a17] p-8 text-white sm:rounded-[40px] sm:p-12 md:p-16">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40 sm:text-sm">
                Personalized Consultation
              </p>

              <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                Luxury isn’t loud.
                <br />
                It’s felt in every detail.
              </h2>
            </div>

            <Link href="/contact">
              <button className="w-full rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-2xl transition-transform hover:scale-105 sm:w-fit sm:px-10 sm:py-5 sm:text-base">
                Book Consultation
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
