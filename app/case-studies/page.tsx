import Link from "next/link";
import { caseStudies } from "@/lib/content/caseStudies";

export const metadata = {
  title: "Case studies — Automatab",
  description:
    "A selection of projects across industries — each one a real problem solved, measured, and maintained in production.",
};

export default function CaseStudiesPage() {
  return (
    <div className="page-enter">
      <section
        style={{
          background: "var(--bg-page)",
          padding: "80px 0 72px",
          borderBottom: "1px solid var(--color-border-cream)",
        }}
      >
        <div className="container-x">
          <div className="overline">Case studies</div>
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
            Results that speak for themselves.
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
            A selection of projects across industries — each one a real
            problem solved, measured, and maintained in production.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div
            className="cs-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 20,
            }}
          >
            {caseStudies.map((cs, i) => {
              const isDark = i % 2 === 0;
              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="cs-card"
                  style={{ display: "block", color: "inherit" }}
                >
                  <div
                    style={{
                      background: isDark ? "var(--color-near-black)" : "var(--bg-card)",
                      padding: "28px 28px 24px",
                      borderBottom: "1px solid var(--color-border-cream)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 11,
                        fontWeight: 500,
                        background: isDark
                          ? "rgba(201,100,66,0.12)"
                          : "var(--color-warm-sand)",
                        color: isDark
                          ? "var(--color-terracotta)"
                          : "var(--color-charcoal-warm)",
                        padding: "3px 9px",
                        borderRadius: 9999,
                      }}
                    >
                      {cs.tag}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: 22,
                        fontWeight: 500,
                        lineHeight: 1.25,
                        color: isDark ? "var(--color-ivory)" : "var(--fg-primary)",
                        marginTop: 14,
                        marginBottom: 12,
                      }}
                    >
                      {cs.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 14,
                        lineHeight: 1.65,
                        color: isDark ? "var(--fg-tertiary)" : "var(--fg-secondary)",
                      }}
                    >
                      {cs.summary}
                    </p>
                  </div>
                  <div
                    style={{
                      padding: "16px 28px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "var(--bg-card)",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 13,
                        color: "var(--color-terracotta)",
                        fontWeight: 500,
                      }}
                    >
                      {cs.outcome}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 13,
                        color: "var(--color-terracotta)",
                      }}
                    >
                      Read more →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--color-near-black)", padding: "72px 0" }}>
        <div className="container-x" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 500,
              color: "var(--color-ivory)",
              marginBottom: 14,
            }}
          >
            Your company could be next.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 17,
              color: "var(--color-olive-gray)",
              marginBottom: 32,
            }}
          >
            Tell us what you&apos;re working on.
          </p>
          <Link
            href="/contact"
            className="btn-primary"
            style={{ fontSize: 16, padding: "13px 28px", borderRadius: 12 }}
          >
            Start a project
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 800px) {
          .cs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
