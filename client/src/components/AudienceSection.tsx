/* ============================================================
   Market8 LTD — Dual Audience Section (B2C + B2B)
   Design: Warm Authority — two-panel split with distinct imagery
   ============================================================ */

import { useEffect, useRef } from "react";
import { ArrowRight, User, Building2 } from "lucide-react";

const B2C_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/Ab9JREYK41JlKTXii6DdNK/sandbox/EOpa1hhy8eXObVSnp6k6lz-img-3_1771961899000_na1fn_bWFya2V0OC1iMmM.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQWI5SlJFWUs0MUpsS1RYaWk2RGROSy9zYW5kYm94L0VPcGExaGh5OGVYT2JWU25wNms2bHotaW1nLTNfMTc3MTk2MTg5OTAwMF9uYTFmbl9iV0Z5YTJWME9DMWlNbU0uanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Lcdw-O~tZx9rvUUvO0BnOC9YBsNWjnno13dTtT1O~rujHHamSG6kBd4a-JNADcxvwz2gR0cOizWJks46ik43Ewe3aOV81-cJQt5f~XEE0TjyJGfjRCNSQrBfN15QFcddMvpqf4-qGe7LCnDFLVQcHtFhfBccc87lpa7I83Jn1HPG6XSdy4hyo3L6Nu54gfWD3qy-jOtSht~dEBgsFa5AQvaO7YnBP~F9colnBM6s~RbGBsHHHc1y1OWp~9evYaDYzdybaf~g9icRUga9JVe34ZtTQKjxLW-ppbXCH-57g63VJeRXInob9oEA6VRD~S0-2zK9HkQp5-a~BBxZsLnRcQ__";

const B2B_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/Ab9JREYK41JlKTXii6DdNK/sandbox/EOpa1hhy8eXObVSnp6k6lz-img-2_1771961903000_na1fn_bWFya2V0OC1iMmI.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQWI5SlJFWUs0MUpsS1RYaWk2RGROSy9zYW5kYm94L0VPcGExaGh5OGVYT2JWU25wNms2bHotaW1nLTJfMTc3MTk2MTkwMzAwMF9uYTFmbl9iV0Z5YTJWME9DMWlNbUkuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Q5cRlZphPNt~77sETQH3iP4MRCaxNQaKCtcEnxDjebBpMSb6J17ACOLVlMlosjC7w0Op5h~FMr-KwHH9L6HAySQ2Wlf~SP~c-pHu8~yjTSnBkXv2MhPWDcJlKt8EqMvU3ga6SUB12AteoXkOfLqvV~-V~Lu~YmnblptgxZdoutDP7HDYdoYxyPeSNMKGcnesCUgJxMY2VdrK5bQpncQ8F74P2Hf854e8OVz2xypnUlEMI7XOL4RAQfy-SZuXOSXq80cUkDFIqy8Vkk9SX1YR26rptTBXsQHSQDLWvMIGqFSf5dA-WnSP3vZKnM8liIh3VfwjMCdoRqZKAUcW5B4nhQ__";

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

export default function AudienceSection() {
  const b2cRef = useReveal();
  const b2bRef = useReveal();

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="business" className="py-20 md:py-28 bg-cream">
      <div className="container">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label">Who We Serve</span>
          <h2
            className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
          >
            One Platform,{" "}
            <span className="italic" style={{ color: "oklch(0.72 0.16 65)" }}>
              Two Worlds
            </span>
          </h2>
          <p
            className="mt-4 text-base md:text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.45 0.015 270)" }}
          >
            Market8 LTD bridges the gap between consumer convenience and
            business efficiency — delivering value at every scale.
          </p>
        </div>

        {/* Two-panel layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* B2C Panel */}
          <div
            ref={b2cRef}
            className="reveal relative rounded-2xl overflow-hidden group"
            style={{ minHeight: "480px" }}
          >
            <img
              src={B2C_IMAGE}
              alt="Market8 LTD consumer shopping experience"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Dark overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.10 0.02 270 / 0.92) 0%, oklch(0.10 0.02 270 / 0.5) 50%, transparent 100%)",
              }}
            />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: "oklch(0.72 0.16 65)" }}
              >
                <User className="w-5 h-5 text-white" />
              </div>

              <span
                className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                For Consumers
              </span>

              <h3
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
              >
                Shop with Confidence
              </h3>

              <p
                className="text-sm leading-relaxed mb-6 max-w-sm"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.80 0.01 80)" }}
              >
                Browse our curated product range, enjoy competitive pricing, and
                receive your order with fast, tracked delivery. Shopping made
                simple, reliable, and enjoyable.
              </p>

              <ul className="space-y-2 mb-6">
                {["Wide product selection", "Secure & easy checkout", "Fast tracked delivery", "Easy returns"].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "oklch(0.85 0.01 80)", fontFamily: "var(--font-body)" }}
                  >
                    <span style={{ color: "oklch(0.72 0.16 65)" }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className="flex items-center gap-2 text-sm font-semibold group/btn"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                Start Shopping
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>

          {/* B2B Panel */}
          <div
            ref={b2bRef}
            className="reveal reveal-delay-2 relative rounded-2xl overflow-hidden group"
            style={{ minHeight: "480px" }}
          >
            <img
              src={B2B_IMAGE}
              alt="Market8 LTD business partnership"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Dark overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.10 0.02 270 / 0.92) 0%, oklch(0.10 0.02 270 / 0.5) 50%, transparent 100%)",
              }}
            />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: "oklch(0.16 0.02 270)" }}
              >
                <Building2 className="w-5 h-5" style={{ color: "oklch(0.72 0.16 65)" }} />
              </div>

              <span
                className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                For Businesses
              </span>

              <h3
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
              >
                Scale Your Procurement
              </h3>

              <p
                className="text-sm leading-relaxed mb-6 max-w-sm"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.80 0.01 80)" }}
              >
                Dedicated B2B accounts with volume pricing, flexible payment
                terms, and a dedicated account manager. We grow with your
                business, adapting to your procurement needs.
              </p>

              <ul className="space-y-2 mb-6">
                {["Volume & wholesale pricing", "Dedicated account manager", "Flexible payment terms", "Priority fulfillment"].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "oklch(0.85 0.01 80)", fontFamily: "var(--font-body)" }}
                  >
                    <span style={{ color: "oklch(0.72 0.16 65)" }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className="flex items-center gap-2 text-sm font-semibold group/btn"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                Partner With Us
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
