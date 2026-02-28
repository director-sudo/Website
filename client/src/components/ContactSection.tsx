/* ============================================================
   Market8 LTD — Contact Section
   Design: Warm Authority — split layout with form + info panel
   Integrated: Crisp Chat visitor segmentation tracking
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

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

export default function ContactSection() {
  const leftRef = useReveal();
  const rightRef = useReveal();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    type: "consumer",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateCrispSegment = (visitorType: string) => {
    if ((window as any).$crisp) {
      const segment = visitorType === "business" ? "b2b_lead" : "b2c_customer";
      (window as any).$crisp.push([
        "set",
        "session:data",
        {
          visitor_type: visitorType,
          segment: segment,
          form_interaction: true,
        },
      ]);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "type") {
      updateCrispSegment(value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    
    if ((window as any).$crisp) {
      (window as any).$crisp.push(["set", "user:email", form.email]);
      (window as any).$crisp.push(["set", "user:nickname", form.name]);
      (window as any).$crisp.push([
        "set",
        "session:data",
        {
          visitor_type: form.type === "business" ? "B2B" : "B2C",
          company: form.company || "Not specified",
          enquiry_type: form.type,
          form_submitted: true,
        },
      ]);
    }
    
    setSubmitted(true);
    toast.success("Message sent! We'll be in touch within 24 hours.");
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.94 0.015 75)" }}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Info Panel */}
          <div ref={leftRef} className="reveal">
            <div className="section-border-left mb-6">
              <span className="section-label">Get in Touch</span>
            </div>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
            >
              Let's Start a{" "}
              <span className="italic" style={{ color: "oklch(0.72 0.16 65)" }}>
                Conversation
              </span>
            </h2>

            <p
              className="text-base leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-body)", color: "oklch(0.40 0.015 270)" }}
            >
              Whether you're a consumer with a question, a business looking to
              partner, or simply curious about what Market8 LTD can offer — we'd
              love to hear from you. Our team responds within 24 hours.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              {[
                { icon: Mail, label: "Email Us", value: "hello@market8.co.uk" },
                { icon: Phone, label: "Call Us", value: "+44 (0) 20 1234 5678" },
                { icon: MapPin, label: "Our Office", value: "London, United Kingdom" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "oklch(0.72 0.16 65 / 0.12)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "oklch(0.72 0.16 65)" }} />
                  </div>
                  <div>
                    <p
                      className="text-xs font-semibold tracking-wide uppercase mb-0.5"
                      style={{ color: "oklch(0.55 0.015 270)", fontFamily: "var(--font-body)" }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-sm font-semibold"
                      style={{ fontFamily: "var(--font-body)", color: "oklch(0.16 0.02 270)" }}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Business hours */}
            <div
              className="mt-10 rounded-2xl p-6"
              style={{ backgroundColor: "oklch(0.16 0.02 270)" }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.72 0.16 65)", fontFamily: "var(--font-body)" }}
              >
                Business Hours
              </p>
              <div className="space-y-2">
                {[
                  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
                  { day: "Saturday", hours: "10:00 AM – 4:00 PM" },
                  { day: "Sunday", hours: "Customer Support Only" },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between items-center">
                    <span
                      className="text-sm"
                      style={{ color: "oklch(0.65 0.01 270)", fontFamily: "var(--font-body)" }}
                    >
                      {day}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "oklch(0.88 0.01 80)", fontFamily: "var(--font-body)" }}
                    >
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div ref={rightRef} className="reveal reveal-delay-2">
            <div
              className="rounded-2xl p-8 md:p-10 shadow-lg"
              style={{
                backgroundColor: "oklch(1 0 0)",
                border: "1px solid oklch(0.88 0.01 75)",
              }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                  <CheckCircle2 className="w-16 h-16" style={{ color: "oklch(0.72 0.16 65)" }} />
                  <h3
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
                  >
                    Message Received!
                  </h3>
                  <p
                    className="text-sm leading-relaxed max-w-xs"
                    style={{ fontFamily: "var(--font-body)", color: "oklch(0.45 0.015 270)" }}
                  >
                    Thank you for reaching out. A member of our team will be in
                    touch within 24 hours. You can also chat with us using the
                    widget in the bottom-right corner.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", company: "", type: "consumer", message: "" }); }}
                    className="btn-outline-amber mt-2 text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3
                    className="text-xl font-bold mb-6"
                    style={{ fontFamily: "var(--font-display)", color: "oklch(0.16 0.02 270)" }}
                  >
                    Send Us a Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-semibold tracking-wide uppercase mb-1.5"
                        style={{ color: "oklch(0.45 0.015 270)", fontFamily: "var(--font-body)" }}
                      >
                        Full Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-lg text-sm border outline-none transition-all"
                        style={{
                          borderColor: "oklch(0.88 0.01 75)",
                          fontFamily: "var(--font-body)",
                          color: "oklch(0.16 0.02 270)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.16 65)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(0.88 0.01 75)")}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold tracking-wide uppercase mb-1.5"
                        style={{ color: "oklch(0.45 0.015 270)", fontFamily: "var(--font-body)" }}
                      >
                        Email Address *
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg text-sm border outline-none transition-all"
                        style={{
                          borderColor: "oklch(0.88 0.01 75)",
                          fontFamily: "var(--font-body)",
                          color: "oklch(0.16 0.02 270)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.16 65)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(0.88 0.01 75)")}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-semibold tracking-wide uppercase mb-1.5"
                        style={{ color: "oklch(0.45 0.015 270)", fontFamily: "var(--font-body)" }}
                      >
                        Company (Optional)
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company"
                        className="w-full px-4 py-3 rounded-lg text-sm border outline-none transition-all"
                        style={{
                          borderColor: "oklch(0.88 0.01 75)",
                          fontFamily: "var(--font-body)",
                          color: "oklch(0.16 0.02 270)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.16 65)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(0.88 0.01 75)")}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold tracking-wide uppercase mb-1.5"
                        style={{ color: "oklch(0.45 0.015 270)", fontFamily: "var(--font-body)" }}
                      >
                        I am a... *
                      </label>
                      <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg text-sm border outline-none transition-all appearance-none"
                        style={{
                          borderColor: "oklch(0.88 0.01 75)",
                          fontFamily: "var(--font-body)",
                          color: "oklch(0.16 0.02 270)",
                          backgroundColor: "white",
                        }}
                      >
                        <option value="consumer">Consumer (Shopping for myself)</option>
                        <option value="business">Business (Bulk/Wholesale)</option>
                        <option value="partner">Potential Partner</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-semibold tracking-wide uppercase mb-1.5"
                      style={{ color: "oklch(0.45 0.015 270)", fontFamily: "var(--font-body)" }}
                    >
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-lg text-sm border outline-none transition-all resize-none"
                      style={{
                        borderColor: "oklch(0.88 0.01 75)",
                        fontFamily: "var(--font-body)",
                        color: "oklch(0.16 0.02 270)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.16 65)")}
                      onBlur={(e) => (e.target.style.borderColor = "oklch(0.88 0.01 75)")}
                    />
                  </div>

                  <button type="submit" className="btn-amber w-full justify-center text-sm">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
