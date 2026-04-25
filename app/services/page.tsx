import Link from "next/link";
import { services, engagementModels } from "@/lib/content/services";

export const metadata = {
  title: "Services — Automatab",
  description:
    "From a single workflow to a complete automation strategy — we design and deploy the right solution for where you are.",
};

export default function ServicesPage() {
  return (
    <div className="page-enter">
      {/* Header */}
      <section
        style={{
          background: "var(--bg-page)",
          padding: "80px 0 72px",
          borderBottom: "1px solid var(--color-border-cream)",
        }}
      >
        <div className="container-x">
          <div className="overline">Services</div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(36px, 6vw, 60px)",
              fontWeight: 500,
              lineHeight: 1.1,
              color: "var(--fg-primary)",
              marginBottom: 20,
              maxWidth: 640,
            }}
          >
            What we build for you.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 19,
              lineHeight: 1.6,
              color: "var(--fg-secondary)",
              maxWidth: 540,
            }}
          >
            From a single workflow to a complete automation strategy — we
            design and deploy the right solution for where you are.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16,
              marginBottom: 64,
            }}
          >
            {services.map((s, i) => (
              <div
                key={i}
                className="card"
                style={{
                  padding: "28px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    fontWeight: 500,
                    background: "var(--color-warm-sand)",
                    color: "var(--color-charcoal-warm)",
                    padding: "3px 9px",
                    borderRadius: 9999,
                    alignSelf: "flex-start",
                  }}
                >
                  {s.tag}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 22,
                    fontWeight: 500,
                    lineHeight: 1.25,
                    color: "var(--fg-primary)",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: "var(--fg-secondary)",
                    flex: 1,
                  }}
                >
                  {s.body}
                </p>
                <Link
                  href="/contact"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    color: "var(--color-terracotta)",
                    marginTop: 8,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  Discuss this service <span style={{ fontSize: 16 }}>→</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Engagement models */}
          <div
            style={{
              borderTop: "1px solid var(--color-border-cream)",
              paddingTop: 64,
            }}
          >
            <div style={{ marginBottom: 40, textAlign: "center" }}>
              <div className="overline">Engagement models</div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 500,
                  color: "var(--fg-primary)",
                }}
              >
                How we work together.
              </h2>
            </div>
            <div
              className="engagement-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
              }}
            >
              {engagementModels.map((m, i) => {
                const isDark = i === 1;
                return (
                  <div
                    key={i}
                    style={{
                      background: isDark ? "var(--color-near-black)" : "var(--bg-card)",
                      border: isDark
                        ? "1px solid var(--color-terracotta)"
                        : "1px solid var(--color-border-cream)",
                      borderRadius: 12,
                      padding: "32px 28px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 11,
                        fontWeight: 500,
                        background: isDark ? "rgba(201,100,66,0.12)" : "var(--color-warm-sand)",
                        color: isDark ? "var(--color-terracotta)" : "var(--color-charcoal-warm)",
                        padding: "3px 9px",
                        borderRadius: 9999,
                      }}
                    >
                      {m.tag}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: 26,
                        fontWeight: 500,
                        color: isDark ? "var(--color-ivory)" : "var(--fg-primary)",
                        margin: "14px 0 10px",
                      }}
                    >
                      {m.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 15,
                        lineHeight: 1.65,
                        color: isDark ? "var(--fg-tertiary)" : "var(--fg-secondary)",
                        marginBottom: 20,
                      }}
                    >
                      {m.desc}
                    </p>
                    {m.bullets.map((b, j) => (
                      <div
                        key={j}
                        style={{
                          display: "flex",
                          gap: 10,
                          alignItems: "flex-start",
                          marginBottom: 8,
                        }}
                      >
                        <div
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            background: isDark ? "var(--color-terracotta)" : "var(--fg-tertiary)",
                            marginTop: 7,
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: 14,
                            color: isDark ? "var(--color-warm-silver)" : "var(--fg-secondary)",
                          }}
                        >
                          {b}
                        </span>
                      </div>
                    ))}
                    <Link
                      href="/contact"
                      className="btn-primary"
                      style={{ marginTop: 24 }}
                    >
                      Get a quote
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1000px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .engagement-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
