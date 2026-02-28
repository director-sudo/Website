/* ============================================================
   Market8 LTD — CTA Banner Section
   Design: Warm Authority — full-width amber gradient CTA
   ============================================================ */

import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function CTASection() {
  const ref = useReveal();

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-24 bg-cream overflow-hidden">
      <div className="container">
        <div
          ref={ref}
          className="reveal relative rounded-3xl overflow-hidden px-8 md:px-16 py-14 md:py-20 text-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.16 0.02 270) 0%, oklch(0.22 0.03 270) 100%)",
            boxShadow: "0 32px 80px oklch(0.16 0.02 270 / 0.25)",
          }}
        >
          {/* Decorative amber glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 -translate-y-1/2 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: "oklch(0.72 0.16 65)" }}
          />

          {/* Decorative circles */}
          <div
            className="absolute top-8 right-8 w-32 h-32 rounded-full opacity-5"
            style={{ border: "2px solid oklch(0.72 0.16 65)" }}
          />
          <div
            className="absolute bottom-8 left-8 w-20 h-20 rounded-full opacity-5"
            style={{ border: "2px solid oklch(0.72 0.16 65)" }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-4 h-4" style={{ color: "oklch(0.72 0.16 65)" }} />
              <span className="section-label">Ready to Get Started?</span>
              <Sparkles className="w-4 h-4" style={{ color: "oklch(0.72 0.16 65)" }} />
            </div>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5 max-w-3xl mx-auto"
              style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
            >
              Join Thousands Who Trust{" "}
              <span className="italic" style={{ color: "oklch(0.72 0.16 65)" }}>
                Market8 LTD
              </span>
            </h2>

            <p
              className="text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
              style={{ fontFamily: "var(--font-body)", color: "oklch(0.65 0.01 270)" }}
            >
              Whether you're shopping for yourself or sourcing for your business,
              Market8 LTD delivers quality, reliability, and value — every time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollTo("#contact")}
                className="btn-amber text-base"
              >
                Get in Touch Today
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo("#services")}
                className="btn-outline-amber text-base"
                style={{
                  borderColor: "oklch(0.75 0.01 270 / 0.4)",
                  color: "oklch(0.88 0.01 80)",
                }}
              >
                View Our Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
