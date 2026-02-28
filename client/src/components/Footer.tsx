/* ============================================================
   Market8 LTD — Footer
   Design: Warm Authority — dark charcoal footer with amber accents
   ============================================================ */

import { ShoppingBag, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "For Business", href: "#business" },
    { label: "Contact", href: "#contact" },
  ],
  "For Consumers": [
    { label: "Browse Products", href: "#contact" },
    { label: "Track Your Order", href: "#contact" },
    { label: "Returns Policy", href: "#contact" },
    { label: "Customer Support", href: "#contact" },
  ],
  "For Businesses": [
    { label: "B2B Accounts", href: "#business" },
    { label: "Bulk Pricing", href: "#business" },
    { label: "Partner Programme", href: "#contact" },
    { label: "Account Manager", href: "#contact" },
  ],
};

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ backgroundColor: "oklch(0.12 0.02 270)" }}>
      {/* Main footer content */}
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
              className="flex items-center gap-2.5 mb-5 group w-fit"
            >
              <div className="w-9 h-9 rounded-lg bg-amber flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "oklch(0.98 0.01 80)" }}
                >
                  Market8
                </span>
                <span
                  className="text-[10px] font-semibold tracking-widest uppercase"
                  style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
                >
                  LTD
                </span>
              </div>
            </a>

            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ fontFamily: "var(--font-body)", color: "oklch(0.55 0.01 270)" }}
            >
              Your trusted partner in online commerce. Serving consumers and
              businesses with quality products, competitive pricing, and
              exceptional service since 2022.
            </p>

            {/* Contact mini-list */}
            <div className="space-y-2.5">
              {[
                { icon: Mail, text: "hello@market8.co.uk" },
                { icon: Phone, text: "+44 (0) 20 1234 5678" },
                { icon: MapPin, text: "London, United Kingdom" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "oklch(0.72 0.16 65)" }} />
                  <span
                    className="text-xs"
                    style={{ fontFamily: "var(--font-body)", color: "oklch(0.55 0.01 270)" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-bold tracking-widest uppercase mb-5"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                      className="text-sm flex items-center gap-1.5 group/link transition-colors"
                      style={{ color: "oklch(0.55 0.01 270)", fontFamily: "var(--font-body)" }}
                    >
                      <ArrowRight
                        className="w-3 h-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"
                        style={{ color: "oklch(0.72 0.16 65)" }}
                      />
                      <span className="group-hover/link:text-amber transition-colors">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "oklch(1 0 0 / 0.06)" }}
      >
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.01 270)" }}
          >
            © {new Date().getFullYear()} Market8 LTD. All rights reserved. Registered in England & Wales.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors hover:text-amber"
                style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.01 270)" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
