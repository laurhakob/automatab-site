import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/content/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study not found" };
  return { title: `${cs.title} — Automatab`, description: cs.summary };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <div className="page-enter">
      <section
        style={{
          background: "var(--bg-page)",
          padding: "64px 0",
          borderBottom: "1px solid var(--color-border-cream)",
        }}
      >
        <div className="container-x">
          <Link
            href="/case-studies"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              color: "var(--fg-tertiary)",
              marginBottom: 32,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            ← Back to case studies
          </Link>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, marginTop: 32 }}>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                fontWeight: 500,
                background: "var(--color-warm-sand)",
                color: "var(--color-charcoal-warm)",
                padding: "3px 9px",
                borderRadius: 9999,
              }}
            >
              {cs.tag}
            </span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "var(--fg-primary)",
              maxWidth: 760,
              marginBottom: 20,
            }}
          >
            {cs.title}
          </h1>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {(
              [
                ["Industry", cs.industry],
                ["Team", cs.team],
                ["Timeline", cs.time],
              ] as const
            ).map(([l, v]) => (
              <div key={l}>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    color: "var(--fg-tertiary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {l}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--color-charcoal-warm)",
                    marginTop: 3,
                  }}
                >
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div
            className="cs-detail-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: 64,
              alignItems: "start",
            }}
          >
            <div>
              {cs.body.map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 17,
                    lineHeight: 1.75,
                    color: "var(--color-charcoal-warm)",
                    marginBottom: 22,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
            <aside
              className="cs-results"
              style={{
                background: "var(--color-near-black)",
                borderRadius: 12,
                padding: "28px 24px",
                position: "sticky",
                top: 80,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  color: "var(--color-olive-gray)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: 20,
                }}
              >
                Results
              </div>
              {cs.results.map((r, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom: 20,
                    paddingBottom: 20,
                    borderBottom:
                      i < cs.results.length - 1
                        ? "1px solid var(--color-border-dark)"
                        : "none",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 30,
                      fontWeight: 500,
                      color: "var(--color-ivory)",
                      lineHeight: 1,
                    }}
                  >
                    {r.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      color: "var(--color-olive-gray)",
                      marginTop: 4,
                    }}
                  >
                    {r.label}
                  </div>
                </div>
              ))}
              <Link
                href="/contact"
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", marginTop: 8 }}
              >
                Start your project
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .cs-detail-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .cs-results { position: static !important; }
        }
      `}</style>
    </div>
  );
}
