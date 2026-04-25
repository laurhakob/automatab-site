import { team, aboutFacts, values } from "@/lib/content/team";

export const metadata = {
  title: "About — Automatab",
  description:
    "Automatab is a specialist AI automation agency founded in 2023. We work with growing companies to build the automation layer they need to scale.",
};

export default function AboutPage() {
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
          <div className="overline">About us</div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(36px, 6vw, 60px)",
              fontWeight: 500,
              lineHeight: 1.1,
              color: "var(--fg-primary)",
              marginBottom: 20,
              maxWidth: 680,
            }}
          >
            We believe automation should feel like a team member, not a fragile script.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 19,
              lineHeight: 1.6,
              color: "var(--fg-secondary)",
              maxWidth: 580,
            }}
          >
            Automatab is a specialist AI automation agency founded in 2023. We
            work with growing companies to build the automation layer they
            need to scale without proportionally scaling headcount.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div
            className="about-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "start",
            }}
          >
            <div>
              <div className="overline">Our story</div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  color: "var(--fg-primary)",
                  marginBottom: 24,
                }}
              >
                Built by operators, not just engineers.
              </h2>
              {[
                "Automatab grew out of a frustration its founders shared at multiple companies: powerful automation tools existed, but translating them into real operational impact was consistently harder than it should be.",
                "Most agencies either sell technology or sell strategy. We do neither in isolation — we embed alongside operations teams, understand how work actually flows, and build automations that stick because they were designed for real use, not demos.",
                "Since 2023 we have helped 40+ companies across fintech, e-commerce, healthcare operations, and professional services — saving a cumulative 4,000+ hours of manual work every month.",
              ].map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "var(--fg-secondary)",
                    marginBottom: 18,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {aboutFacts.map((f) => (
                <div
                  key={f.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "14px 0",
                    borderBottom: "1px solid var(--color-border-cream)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 14,
                      color: "var(--fg-tertiary)",
                    }}
                  >
                    {f.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 22,
                      fontWeight: 500,
                      color: "var(--fg-primary)",
                    }}
                  >
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="section-sm"
        style={{
          background: "var(--bg-card)",
          borderTop: "1px solid var(--color-border-cream)",
          borderBottom: "1px solid var(--color-border-cream)",
        }}
      >
        <div className="container-x">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div className="overline">Values</div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 500,
                color: "var(--fg-primary)",
              }}
            >
              How we work.
            </h2>
          </div>
          <div
            className="values-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}
          >
            {values.map((v, i) => (
              <div key={i} className="card" style={{ padding: "26px 24px" }}>
                <h4
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 20,
                    fontWeight: 500,
                    color: "var(--fg-primary)",
                    marginBottom: 10,
                  }}
                >
                  {v.title}
                </h4>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: "var(--fg-secondary)",
                  }}
                >
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div style={{ marginBottom: 44 }}>
            <div className="overline">The team</div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 500,
                color: "var(--fg-primary)",
              }}
            >
              The people behind the automations.
            </h2>
          </div>
          <div
            className="team-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}
          >
            {team.map((m, i) => (
              <div key={i} className="team-card">
                <div className="avatar">{m.init}</div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 18,
                      fontWeight: 500,
                      color: "var(--fg-primary)",
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 12,
                      fontWeight: 500,
                      color: "var(--color-terracotta)",
                      marginTop: 2,
                    }}
                  >
                    {m.role}
                  </div>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "var(--fg-secondary)",
                  }}
                >
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .values-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .values-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
