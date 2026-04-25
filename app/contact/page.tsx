import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact — Automatab",
  description:
    "Tell us about the process you'd like to automate. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <div className="page-enter">
      <section
        style={{
          background: "var(--bg-page)",
          padding: "80px 0",
          borderBottom: "1px solid var(--color-border-cream)",
        }}
      >
        <div className="container-x">
          <div className="overline">Contact</div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: 500,
              lineHeight: 1.1,
              color: "var(--fg-primary)",
              maxWidth: 560,
            }}
          >
            Let&apos;s talk about your automation.
          </h1>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div
            className="contact-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "3fr 2fr",
              gap: 80,
              alignItems: "start",
            }}
          >
            <div>
              <ContactForm />
            </div>

            {/* Info */}
            <div>
              <div
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--color-border-cream)",
                  borderRadius: 12,
                  padding: "28px 24px",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 18,
                    fontWeight: 500,
                    color: "var(--fg-primary)",
                    marginBottom: 16,
                  }}
                >
                  Get in touch directly
                </div>
                {(
                  [
                    ["Email", "hello@automatab.com"],
                    ["London", "EC2A 1NT, United Kingdom"],
                    ["New York", "NY 10013, United States"],
                  ] as const
                ).map(([l, v]) => (
                  <div key={l} style={{ marginBottom: 14 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 12,
                        color: "var(--fg-tertiary)",
                        marginBottom: 2,
                      }}
                    >
                      {l}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 14,
                        color: "var(--color-charcoal-warm)",
                      }}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: "var(--color-near-black)",
                  borderRadius: 12,
                  padding: 24,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 16,
                    fontWeight: 500,
                    color: "var(--color-ivory)",
                    marginBottom: 8,
                  }}
                >
                  Free process audit
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: "var(--color-olive-gray)",
                    marginBottom: 16,
                  }}
                >
                  Not sure where to start? We offer a free 1-hour audit where
                  we review your existing processes and identify your top
                  three automation opportunities.
                </p>
                <button
                  type="button"
                  style={{
                    background: "var(--color-terracotta)",
                    color: "var(--color-ivory)",
                    border: "none",
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    fontWeight: 500,
                    padding: "9px 18px",
                    borderRadius: 8,
                  }}
                >
                  Book a free audit
                </button>
              </div>

              <div
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--color-border-cream)",
                  borderRadius: 12,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    color: "var(--fg-tertiary)",
                    marginBottom: 8,
                  }}
                >
                  Typical first reply
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 24,
                    fontWeight: 500,
                    color: "var(--fg-primary)",
                  }}
                >
                  &lt; 4 hours
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    color: "var(--fg-secondary)",
                    marginTop: 4,
                  }}
                >
                  during business hours
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </div>
  );
}
