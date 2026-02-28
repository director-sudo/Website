/* ============================================================
   Market8 LTD — Services Section
   Design: Warm Authority — comprehensive service showcase
   Services: Online Sales, Marketing, IT Support, AI Solutions
   ============================================================ */

import { useEffect, useRef } from "react";
import {
  ShoppingCart,
  Zap,
  Brain,
  BarChart3,
  Truck,
  HeadphonesIcon,
  Shield,
  RefreshCw,
  MessageSquare,
  Phone,
  Code,
  TrendingUp,
  Lock,
  Users,
} from "lucide-react";

const serviceCategories = [
  {
    id: "online-sales",
    title: "Online Sales",
    subtitle: "Primary Service — Quality Products & Wholesale",
    icon: ShoppingCart,
    color: "oklch(0.72 0.16 65)",
    bgColor: "oklch(0.72 0.16 65 / 0.08)",
    services: [
      {
        icon: ShoppingCart,
        title: "Online Retail",
        description: "Curated selection of quality products with seamless checkout and fast delivery.",
        tag: "B2C",
      },
      {
        icon: BarChart3,
        title: "Bulk & Wholesale",
        description: "Competitive pricing, flexible terms, and dedicated account managers for businesses.",
        tag: "B2B",
      },
      {
        icon: Truck,
        title: "Express Delivery",
        description: "Nationwide network with real-time tracking and proactive communication.",
        tag: "Both",
      },
      {
        icon: RefreshCw,
        title: "Easy Returns",
        description: "Hassle-free returns and exchanges with our straightforward policy.",
        tag: "B2C",
      },
    ],
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    subtitle: "Next-Gen Business Automation",
    icon: Brain,
    color: "oklch(0.35 0.10 200)",
    bgColor: "oklch(0.35 0.10 200 / 0.08)",
    services: [
      {
        icon: MessageSquare,
        title: "AI Chat Widgets",
        description: "Intelligent chatbots for websites that qualify leads, answer FAQs, and convert visitors 24/7.",
        tag: "B2B",
      },
      {
        icon: Phone,
        title: "AI Phone Reception",
        description: "Automated phone answering system that handles calls, schedules appointments, and routes inquiries.",
        tag: "B2B",
      },
      {
        icon: Users,
        title: "AI Receptionists",
        description: "Virtual receptionists that manage customer interactions, bookings, and administrative tasks intelligently.",
        tag: "B2B",
      },
      {
        icon: Zap,
        title: "Custom AI Agents",
        description: "Tailored AI solutions for your specific business processes and workflows.",
        tag: "B2B",
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing Services",
    subtitle: "Growth & Brand Strategy",
    icon: TrendingUp,
    color: "oklch(0.55 0.15 30)",
    bgColor: "oklch(0.55 0.15 30 / 0.08)",
    services: [
      {
        icon: TrendingUp,
        title: "Digital Marketing",
        description: "SEO, SEM, social media, and content strategies to boost your online visibility and sales.",
        tag: "B2B",
      },
      {
        icon: BarChart3,
        title: "Analytics & Reporting",
        description: "Data-driven insights and comprehensive performance reports to optimize your campaigns.",
        tag: "B2B",
      },
      {
        icon: Users,
        title: "Brand Strategy",
        description: "Develop a compelling brand identity and messaging that resonates with your target audience.",
        tag: "B2B",
      },
      {
        icon: MessageSquare,
        title: "Content Creation",
        description: "Professional copywriting, graphics, and multimedia content tailored to your brand voice.",
        tag: "B2B",
      },
    ],
  },
  {
    id: "it-support",
    title: "IT Support Services",
    subtitle: "Technical Excellence & Security",
    icon: Code,
    color: "oklch(0.45 0.12 270)",
    bgColor: "oklch(0.45 0.12 270 / 0.08)",
    services: [
      {
        icon: Code,
        title: "Web Development",
        description: "Custom websites, e-commerce platforms, and web applications built for performance.",
        tag: "B2B",
      },
      {
        icon: Shield,
        title: "Cybersecurity",
        description: "Security audits, threat protection, and compliance solutions to safeguard your business.",
        tag: "B2B",
      },
      {
        icon: Lock,
        title: "System Administration",
        description: "Server management, cloud infrastructure, and IT infrastructure optimization.",
        tag: "B2B",
      },
      {
        icon: HeadphonesIcon,
        title: "Technical Support",
        description: "24/7 helpdesk support, troubleshooting, and maintenance for your IT systems.",
        tag: "B2B",
      },
    ],
  },
];

const tagColors: Record<string, { bg: string; text: string }> = {
  "B2C": { bg: "oklch(0.72 0.16 65 / 0.12)", text: "oklch(0.55 0.16 65)" },
  "B2B": { bg: "oklch(0.16 0.02 270 / 0.08)", text: "oklch(0.16 0.02 270)" },
  "Both": { bg: "oklch(0.50 0.10 200 / 0.10)", text: "oklch(0.35 0.10 200)" },
};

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

export default function ServicesSection() {
  const headerRef = useReveal();

  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.98 0.01 80)" }}
    >
      <div className="container">
        {/* Header */}
        <div ref={headerRef} className="reveal max-w-3xl mb-20">
          <div className="section-border-left mb-4">
            <span className="section-label">Our Expertise</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
          >
            Complete Business Solutions
          </h2>
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
          >
            From online retail to cutting-edge AI solutions, Market8 LTD provides comprehensive services to power your business growth.
          </p>
        </div>

        {/* Service Categories */}
        <div className="space-y-24">
          {serviceCategories.map((category, idx) => {
            const CategoryIcon = category.icon;
            return (
              <div key={category.id} className={idx % 2 === 0 ? "" : "lg:flex lg:flex-row-reverse lg:gap-12"}>
                {/* Category Header */}
                <div
                  className={`reveal mb-10 lg:mb-0 ${idx % 2 === 0 ? "lg:w-1/3" : "lg:w-1/3"}`}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: category.bgColor }}
                  >
                    <CategoryIcon className="w-8 h-8" style={{ color: category.color }} />
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-bold mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
                  >
                    {category.title}
                  </h3>
                  <p
                    className="text-sm font-semibold tracking-wide uppercase mb-4"
                    style={{ color: category.color, fontFamily: "var(--font-body)" }}
                  >
                    {category.subtitle}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-body)", color: "oklch(0.45 0.015 270)" }}
                  >
                    {category.id === "online-sales" && "Our primary service offering quality products to consumers and businesses worldwide."}
                    {category.id === "ai-solutions" && "Intelligent automation solutions that transform how you interact with customers and manage operations."}
                    {category.id === "marketing" && "Strategic marketing services designed to grow your brand and drive measurable results."}
                    {category.id === "it-support" && "Technical expertise to build, secure, and maintain your digital infrastructure."}
                  </p>
                </div>

                {/* Service Cards Grid */}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${idx % 2 === 0 ? "lg:w-2/3" : "lg:w-2/3"}`}>
                  {category.services.map((service) => {
                    const ServiceIcon = service.icon;
                    const tagColor = tagColors[service.tag];
                    return (
                      <div
                        key={service.title}
                        className="reveal rounded-2xl p-6 border transition-all hover:shadow-lg hover:scale-105"
                        style={{
                          backgroundColor: "oklch(1 0 0)",
                          borderColor: "oklch(0.88 0.01 75)",
                        }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: category.bgColor }}
                          >
                            <ServiceIcon className="w-6 h-6" style={{ color: category.color }} />
                          </div>
                          <span
                            className="text-xs font-bold px-3 py-1 rounded-full"
                            style={{
                              backgroundColor: tagColor.bg,
                              color: tagColor.text,
                            }}
                          >
                            {service.tag}
                          </span>
                        </div>
                        <h4
                          className="text-lg font-bold mb-2"
                          style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
                        >
                          {service.title}
                        </h4>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ fontFamily: "var(--font-body)", color: "oklch(0.45 0.015 270)" }}
                        >
                          {service.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-20 pt-20 border-t" style={{ borderColor: "oklch(0.88 0.01 75)" }}>
          <p
            className="text-center text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
          >
            Need a combination of services? We specialize in integrated solutions that work together seamlessly. Let's discuss how we can support your business goals.
          </p>
        </div>
      </div>
    </section>
  );
}
