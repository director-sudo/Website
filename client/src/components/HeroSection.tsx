/* ============================================================
   Market8 LTD — Hero Section
   Design: Warm Authority — split-panel layout, 55/45 text/image
   Dark charcoal background with amber accents, editorial feel
   ============================================================ */

import { useEffect, useRef } from "react";
import { ArrowRight, TrendingUp, Users, Package } from "lucide-react";

const HERO_IMAGE_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/Ab9JREYK41JlKTXii6DdNK/sandbox/EOpa1hhy8eXObVSnp6k6lz-img-1_1771961901000_na1fn_bWFya2V0OC1oZXJv.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQWI5SlJFWUs0MUpsS1RYaWk2RGROSy9zYW5kYm94L0VPcGExaGh5OGVYT2JWU25wNms2bHotaW1nLTFfMTc3MTk2MTkwMTAwMF9uYTFmbl9iV0Z5YTJWME9DMW9aWEp2LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=t~ASoh402DxYOtLCmfEC9lkr8Xk4JyvMR0HhxLeoBpW60HcOvqeLuaR854K7ebhWjkxZ6EMrFhnkIe558XL~QV5nwSXvFFpGNalfCHdPftRK-lvqFz2VzI26RBT70~iX-800~hwElP1fFi23Ltoag0wttvBaYtL7Hk4TCxMMnOP8XJ5TgDdpYhwXYdzvghyOv6Zjy6f3~eiJgnc7ww-Pjh0fVgmGYnGe8NDrCbI2L5hnXk9jqVUosHgGxay-Z286vaWdEzGyVN082XXmJJ90~lG63X-pAi8o4yscouW5dCMPD7rr4qu6yExpSiGokB6Nzjjab~vUv0-fuIM4CIap-g__";

const badges = [
  { icon: TrendingUp, label: "2 Years Strong" },
  { icon: Users, label: "B2C & B2B" },
  { icon: Package, label: "Fast Delivery" },
];

export default function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (textRef.current) {
        textRef.current.classList.add("visible");
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "oklch(0.16 0.02 270)" }}
    >
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, oklch(0.72 0.16 65) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, oklch(0.72 0.16 65) 0%, transparent 40%)`,
        }}
      />

      <div className="container relative z-10 py-24 md:py-0 md:min-h-screen md:flex md:items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 w-full items-center">

          {/* Text Panel — 55% */}
          <div
            ref={textRef}
            className="md:col-span-7 reveal pr-0 md:pr-12"
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-amber" />
              <span className="section-label" style={{ color: "oklch(0.72 0.16 65)" }}>
                Online Sales Excellence
              </span>
            </div>

            {/* Main headline */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
            >
              Selling Smarter,{" "}
              <span
                className="italic"
                style={{ color: "oklch(0.72 0.16 65)" }}
              >
                Delivering
              </span>{" "}
              Better.
            </h1>

            {/* Subheadline */}
            <p
              className="text-base md:text-lg leading-relaxed mb-8 max-w-xl"
              style={{
                fontFamily: "var(--font-body)",
                color: "oklch(0.75 0.01 270)",
              }}
            >
              Market8 LTD is your trusted partner in online commerce — connecting
              quality products with consumers and businesses alike. Two years of
              proven results, thousands of satisfied customers, and a commitment
              to excellence that never wavers.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 mb-10">
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold"
                  style={{
                    borderColor: "oklch(0.72 0.16 65 / 0.4)",
                    color: "oklch(0.88 0.10 65)",
                    fontFamily: "var(--font-body)",
                    backgroundColor: "oklch(0.72 0.16 65 / 0.08)",
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: "oklch(0.72 0.16 65)" }} />
                  {label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection("#services")}
                className="btn-amber text-base"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection("#contact")}
                className="btn-outline-amber text-base"
                style={{
                  borderColor: "oklch(0.75 0.01 270 / 0.4)",
                  color: "oklch(0.88 0.01 80)",
                }}
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Image Panel — 45% */}
          <div className="md:col-span-5 relative">
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              style={{
                boxShadow: "0 32px 80px oklch(0 0 0 / 0.5), 0 0 0 1px oklch(0.72 0.16 65 / 0.2)",
              }}
            >
              <img
                src={HERO_IMAGE_URL}
                alt="Market8 LTD — Online Sales Operations"
                className="w-full h-[320px] md:h-[500px] object-cover"
                loading="eager"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.16 0.02 270 / 0.3) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -left-6 rounded-xl px-5 py-4 shadow-xl"
              style={{
                backgroundColor: "oklch(0.72 0.16 65)",
                boxShadow: "0 16px 40px oklch(0.72 0.16 65 / 0.4)",
              }}
            >
              <p
                className="text-3xl font-bold"
                style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
              >
                2+
              </p>
              <p
                className="text-xs font-semibold tracking-wide uppercase mt-0.5"
                style={{ color: "oklch(0.98 0.01 80 / 0.85)", fontFamily: "var(--font-body)" }}
              >
                Years of Success
              </p>
            </div>

            {/* Floating trust badge */}
            <div
              className="absolute -top-4 -right-4 rounded-xl px-4 py-3 shadow-lg"
              style={{
                backgroundColor: "oklch(0.98 0.01 80)",
                boxShadow: "0 8px 24px oklch(0 0 0 / 0.2)",
              }}
            >
              <p
                className="text-xs font-semibold tracking-wide uppercase"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                Trusted by
              </p>
              <p
                className="text-xl font-bold"
                style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
              >
                10,000+
              </p>
              <p
                className="text-xs"
                style={{ color: "oklch(0.50 0.015 270)", fontFamily: "var(--font-body)" }}
              >
                Customers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z"
            fill="oklch(0.98 0.01 80)"
          />
        </svg>
      </div>
    </section>
  );
}
