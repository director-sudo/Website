/* ============================================================
   Market8 LTD — AI Solutions Showcase
   Design: Warm Authority — modern tech showcase with product cards
   Products: AI Chat Widgets, AI Phone Reception, AI Receptionists
   ============================================================ */

import { useEffect, useRef } from "react";
import { MessageSquare, Phone, Users, Zap, ArrowRight } from "lucide-react";

const aiProducts = [
  {
    id: "chat-widget",
    icon: MessageSquare,
    title: "AI Chat Widget",
    subtitle: "Intelligent Website Chatbot",
    description: "24/7 automated customer engagement that qualifies leads, answers FAQs, and converts visitors into customers.",
    features: [
      "Intelligent lead qualification (B2C/B2B)",
      "FAQ automation with custom responses",
      "Visitor segmentation & tracking",
      "Seamless handoff to human agents",
      "Real-time analytics & reporting",
    ],
    benefits: "Increase conversion rates by 30-40% while reducing support workload.",
    color: "oklch(0.35 0.10 200)",
    bgColor: "oklch(0.35 0.10 200 / 0.08)",
  },
  {
    id: "phone-reception",
    icon: Phone,
    title: "AI Phone Reception",
    subtitle: "Automated Call Handling System",
    description: "Intelligent phone system that answers calls, schedules appointments, and routes inquiries to the right department.",
    features: [
      "Natural language understanding",
      "Appointment scheduling & confirmation",
      "Call routing & voicemail transcription",
      "Business hours management",
      "Integration with your CRM",
    ],
    benefits: "Never miss a call again. Handle 100+ calls daily without additional staff.",
    color: "oklch(0.55 0.15 30)",
    bgColor: "oklch(0.55 0.15 30 / 0.08)",
  },
  {
    id: "receptionist",
    icon: Users,
    title: "AI Receptionist",
    subtitle: "Virtual Front Desk Assistant",
    description: "Comprehensive virtual receptionist that manages customer interactions, bookings, and administrative tasks intelligently.",
    features: [
      "Multi-channel communication (chat, email, phone)",
      "Appointment & resource management",
      "Customer database management",
      "Workflow automation",
      "Human escalation when needed",
    ],
    benefits: "Reduce administrative overhead by 50% while improving customer experience.",
    color: "oklch(0.45 0.12 270)",
    bgColor: "oklch(0.45 0.12 270 / 0.08)",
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function AISolutionsSection() {
  const headerRef = useReveal();

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="ai-solutions"
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.94 0.015 75)" }}
    >
      <div className="container">
        {/* Header */}
        <div ref={headerRef} className="reveal max-w-3xl mx-auto text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-5 h-5" style={{ color: "oklch(0.72 0.16 65)" }} />
            <span className="section-label">Powered by AI</span>
            <Zap className="w-5 h-5" style={{ color: "oklch(0.72 0.16 65)" }} />
          </div>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
          >
            Next-Generation Business{" "}
            <span className="italic" style={{ color: "oklch(0.72 0.16 65)" }}>
              Automation
            </span>
          </h2>

          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
          >
            Transform how you interact with customers and manage operations. Our AI solutions work 24/7 to increase efficiency, improve customer experience, and drive growth.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {aiProducts.map((product) => {
            const ProductIcon = product.icon;
            return (
              <div
                key={product.id}
                className="reveal group rounded-2xl overflow-hidden transition-all hover:shadow-2xl hover:scale-105"
                style={{
                  backgroundColor: "oklch(1 0 0)",
                  border: "1px solid oklch(0.88 0.01 75)",
                }}
              >
                {/* Header */}
                <div
                  className="p-8 pb-6"
                  style={{ backgroundColor: product.bgColor }}
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: "oklch(1 0 0)" }}
                  >
                    <ProductIcon className="w-7 h-7" style={{ color: product.color }} />
                  </div>
                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
                  >
                    {product.title}
                  </h3>
                  <p
                    className="text-xs font-semibold tracking-wide uppercase"
                    style={{ color: product.color, fontFamily: "var(--font-body)" }}
                  >
                    {product.subtitle}
                  </p>
                </div>

                {/* Content */}
                <div className="px-8 py-6 pb-8">
                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
                  >
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <p
                      className="text-xs font-bold tracking-wide uppercase mb-3"
                      style={{ color: "oklch(0.45 0.015 270)", fontFamily: "var(--font-body)" }}
                    >
                      Key Features
                    </p>
                    <ul className="space-y-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: product.color }}
                          />
                          <span
                            className="text-xs leading-relaxed"
                            style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div
                    className="rounded-lg p-4 mb-6"
                    style={{ backgroundColor: product.bgColor }}
                  >
                    <p
                      className="text-xs font-semibold mb-1"
                      style={{ color: product.color, fontFamily: "var(--font-body)" }}
                    >
                      Expected Impact
                    </p>
                    <p
                      className="text-sm font-semibold"
                      style={{ fontFamily: "var(--font-body)", color: "oklch(0.16 0.02 270)" }}
                    >
                      {product.benefits}
                    </p>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => scrollTo("#contact")}
                    className="w-full px-4 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all group/btn"
                    style={{
                      backgroundColor: product.color,
                      color: "white",
                    }}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Integration Section */}
        <div
          className="reveal rounded-2xl p-8 md:p-12 text-center"
          style={{
            backgroundColor: "oklch(0.16 0.02 270)",
            border: "1px solid oklch(0.72 0.16 65 / 0.3)",
          }}
        >
          <h3
            className="text-2xl md:text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "oklch(0.88 0.01 80)" }}
          >
            Works Together Seamlessly
          </h3>
          <p
            className="text-base leading-relaxed max-w-2xl mx-auto mb-6"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.65 0.01 270)" }}
          >
            Combine our AI solutions with your existing systems. The chat widget feeds leads to your phone system, which routes to your receptionist — creating a unified customer experience across all touchpoints.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["CRM Integration", "API Access", "Custom Training", "White-Label Options"].map((feature) => (
              <div
                key={feature}
                className="px-4 py-2 rounded-full text-sm font-semibold"
                style={{
                  backgroundColor: "oklch(0.72 0.16 65 / 0.15)",
                  color: "oklch(0.72 0.16 65)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
