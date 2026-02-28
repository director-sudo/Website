/* ============================================================
   Market8 LTD — Stats Section
   Design: Warm Authority — horizontal stats ticker on cream bg
   ============================================================ */

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const stats: Stat[] = [
  { value: 10000, suffix: "+", label: "Happy Customers" },
  { value: 2, suffix: " Years", label: "In Operation" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
  { value: 500, suffix: "+", label: "Business Partners" },
  { value: 50000, suffix: "+", label: "Orders Fulfilled" },
];

function CountUp({ target, suffix, prefix = "" }: { target: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const formatted = count >= 1000 ? (count / 1000).toFixed(count >= 10000 ? 0 : 1) + "K" : count.toString();

  return (
    <span ref={ref}>
      {prefix}{target >= 1000 ? formatted : count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: "oklch(0.94 0.015 75)" }}>
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center ${i < stats.length - 1 ? "md:border-r md:border-amber-200" : ""}`}
            >
              <p
                className="text-3xl md:text-4xl font-bold mb-1"
                style={{ fontFamily: "var(--font-display)", color: "oklch(0.72 0.16 65)" }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </p>
              <p
                className="text-sm font-semibold tracking-wide"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.50 0.015 270)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
