/* ============================================================
   Market8 LTD — Testimonials Section
   Design: Warm Authority — card grid on charcoal background
   ============================================================ */

import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Individual Consumer",
    type: "B2C",
    rating: 5,
    text: "Market8 LTD has completely changed how I shop online. The product quality is consistently excellent, delivery is always on time, and their customer service team is genuinely helpful. I wouldn't shop anywhere else.",
    initials: "SM",
  },
  {
    name: "James Thornton",
    role: "Procurement Manager, TechCorp Ltd",
    type: "B2B",
    rating: 5,
    text: "We've been using Market8 LTD for our office supply procurement for over a year. The volume pricing is competitive, the account management is professional, and they've never let us down on delivery timelines.",
    initials: "JT",
  },
  {
    name: "Priya Sharma",
    role: "Small Business Owner",
    type: "B2B",
    rating: 5,
    text: "As a small business, I needed a supplier I could trust. Market8 LTD's flexible terms and dedicated support have been invaluable. They treat small businesses with the same respect as large enterprises.",
    initials: "PS",
  },
  {
    name: "David Chen",
    role: "Regular Customer",
    type: "B2C",
    rating: 5,
    text: "The returns process is so simple — I had an issue with an order and it was resolved within 24 hours. That kind of service builds real loyalty. Highly recommend to anyone looking for reliable online shopping.",
    initials: "DC",
  },
  {
    name: "Emma Williams",
    role: "Operations Director, Retail Chain",
    type: "B2B",
    rating: 5,
    text: "Market8 LTD handles a significant portion of our stock replenishment. Their reliability and transparent pricing have made them an indispensable part of our supply chain. Two years in and still going strong.",
    initials: "EW",
  },
  {
    name: "Michael O'Brien",
    role: "Consumer",
    type: "B2C",
    rating: 5,
    text: "I was skeptical at first, but after my first order I was completely won over. Fast delivery, well-packaged products, and a website that's actually easy to use. Market8 LTD sets the standard.",
    initials: "MO",
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function TestimonialsSection() {
  const headerRef = useReveal();

  return (
    <section
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.16 0.02 270)" }}
    >
      <div className="container">
        {/* Header */}
        <div ref={headerRef} className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">Customer Stories</span>
          <h2
            className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
          >
            Trusted by{" "}
            <span className="italic" style={{ color: "oklch(0.72 0.16 65)" }}>
              Thousands
            </span>
          </h2>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.65 0.01 270)" }}
          >
            Don't take our word for it — here's what our customers and business
            partners have to say about working with Market8 LTD.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  delay,
}: {
  testimonial: (typeof testimonials)[0];
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="reveal rounded-2xl p-7 flex flex-col gap-4 card-hover"
      style={{
        backgroundColor: "oklch(0.22 0.02 270)",
        border: "1px solid oklch(1 0 0 / 0.06)",
        transitionDelay: `${delay}s`,
      }}
    >
      {/* Quote icon */}
      <Quote className="w-6 h-6 opacity-40" style={{ color: "oklch(0.72 0.16 65)" }} />

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" style={{ color: "oklch(0.72 0.16 65)" }} />
        ))}
      </div>

      {/* Text */}
      <p
        className="text-sm leading-relaxed flex-1"
        style={{ fontFamily: "var(--font-body)", color: "oklch(0.75 0.01 270)" }}
      >
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "oklch(1 0 0 / 0.08)" }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{
            backgroundColor: "oklch(0.72 0.16 65 / 0.2)",
            color: "oklch(0.72 0.16 65)",
            fontFamily: "var(--font-display)",
          }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p
            className="text-sm font-semibold"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.92 0.01 80)" }}
          >
            {testimonial.name}
          </p>
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.55 0.01 270)" }}
          >
            {testimonial.role}
          </p>
        </div>
        <span
          className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: testimonial.type === "B2C" ? "oklch(0.72 0.16 65 / 0.15)" : "oklch(0.40 0.05 200 / 0.2)",
            color: testimonial.type === "B2C" ? "oklch(0.72 0.16 65)" : "oklch(0.65 0.10 200)",
            fontFamily: "var(--font-body)",
          }}
        >
          {testimonial.type}
        </span>
      </div>
    </div>
  );
}
