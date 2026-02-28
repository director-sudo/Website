/* ============================================================
   Market8 LTD — About Section
   Design: Warm Authority — alternating image/text, editorial layout
   Updated: Comprehensive service overview
   ============================================================ */

import { useEffect, useRef } from "react";
import { CheckCircle2, ShoppingCart, Brain, TrendingUp, Code } from "lucide-react";

const ABOUT_IMAGE_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/Ab9JREYK41JlKTXii6DdNK/sandbox/EOpa1hhy8eXObVSnp6k6lz-img-4_1771961904000_na1fn_bWFya2V0OC1hYm91dA.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQWI5SlJFWUs0MUpsS1RYaWk2RGROSy9zYW5kYm94L0VPcGExaGh5OGVYT2JWU25wNms2bHotaW1nLTRfMTc3MTk2MTkwNDAwMF9uYTFmbl9iV0Z5YTJWME9DMWhZbTkxZEEuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aAu2CucXrzlPjJlGi~GIEX6NY4-mPBe4gIGwRtejV4QBKFkVNjyPkhoiJp7mUeQnAACsrmhNgWeTA0TgsevIsLH3huSR15RtvOOm3rlQ1YAJDEeHna2QxYwNQrOaI-7T662XGZ2rsbS3oSY~RMELsNAxFmtbTlltB696RUP06RdNXoGQoqlxy4wMXe5sMMe14d06XpOhuUybHTVdVC9oyawpi5nL3FHC8QMZmMidFXiaM5r3Lu4I2f214ljJxk0JUsdvRW2KfRpWvAj7m7Al~ubngStt~2YhsCm9Zs-M65JgB90dBHTdtxt26e14hI7FX4SW8C2Ij55eS6~CzR6lUw__";

const highlights = [
  "Founded with a mission: quality products and services accessible to all",
  "Serving consumers, businesses, and enterprises with tailored solutions",
  "Primary focus: online retail with expanding AI and digital services",
  "Expert team in e-commerce, marketing, IT, and AI innovation",
  "Transparent pricing and dedicated support across all service lines",
];

const serviceOverview = [
  {
    icon: ShoppingCart,
    title: "Online Sales",
    description: "Our flagship service — quality products for consumers and wholesale for businesses.",
  },
  {
    icon: Brain,
    title: "AI Solutions",
    description: "Cutting-edge AI agents, chatbots, and receptionists for business automation.",
  },
  {
    icon: TrendingUp,
    title: "Marketing",
    description: "Strategic digital marketing, analytics, and brand development services.",
  },
  {
    icon: Code,
    title: "IT Support",
    description: "Web development, cybersecurity, and technical infrastructure solutions.",
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function AboutSection() {
  const leftRef = useReveal();
  const rightRef = useReveal();

  return (
    <section id="about" className="py-20 md:py-28 bg-cream">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image side */}
          <div ref={leftRef} className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={ABOUT_IMAGE_URL}
                alt="Market8 LTD fulfillment operations"
                className="w-full h-[380px] md:h-[480px] object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ boxShadow: "inset 0 0 0 1px oklch(0.72 0.16 65 / 0.2)" }}
              />
            </div>

            <div
              className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl -z-10"
              style={{ backgroundColor: "oklch(0.72 0.16 65 / 0.12)" }}
            />

            <div
              className="absolute top-6 -left-5 rounded-xl px-4 py-3 shadow-lg"
              style={{
                backgroundColor: "oklch(0.16 0.02 270)",
                boxShadow: "0 8px 24px oklch(0 0 0 / 0.25)",
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-1"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                Established
              </p>
              <p
                className="text-2xl font-bold"
                style={{ color: "oklch(0.88 0.01 80)", fontFamily: "var(--font-display)" }}
              >
                2022
              </p>
            </div>
          </div>

          {/* Text side */}
          <div ref={rightRef} className="reveal">
            <div className="section-border-left mb-6">
              <span className="section-label">Our Story</span>
            </div>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
            >
              From Online Retail to{" "}
              <span className="italic" style={{ color: "oklch(0.72 0.16 65)" }}>
                Integrated Solutions
              </span>
            </h2>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
            >
              Market8 LTD started as a trusted online sales platform connecting quality products with consumers and businesses. Over two years, we've expanded to offer comprehensive digital solutions including AI-powered automation, strategic marketing, and IT support services.
            </p>

            {/* Highlights */}
            <div className="space-y-3 mb-10">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.72 0.16 65)" }} />
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
                  >
                    {highlight}
                  </p>
                </div>
              ))}
            </div>

            {/* Service Overview Grid */}
            <div className="grid grid-cols-2 gap-4 mt-12 pt-8 border-t" style={{ borderColor: "oklch(0.88 0.01 75)" }}>
              {serviceOverview.map(({ icon: Icon, title, description }) => (
                <div key={title} className="group">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: "oklch(0.72 0.16 65 / 0.12)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "oklch(0.72 0.16 65)" }} />
                  </div>
                  <p
                    className="text-xs font-bold tracking-wide uppercase mb-1"
                    style={{ color: "oklch(0.16 0.02 270)", fontFamily: "var(--font-body)" }}
                  >
                    {title}
                  </p>
                  <p
                    className="text-xs leading-snug"
                    style={{ fontFamily: "var(--font-body)", color: "oklch(0.45 0.015 270)" }}
                  >
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
