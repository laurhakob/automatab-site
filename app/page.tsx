import Image from "next/image";
import Link from "next/link";
import HeroVisual from "@/components/HeroVisual";
import ServiceTabs from "@/components/ServiceTabs";
import Faq from "@/components/Faq";
import { stats, processSteps } from "@/lib/content/faqs";

export default function HomePage() {
  return (
    <div className="page-enter">
      {/* HERO */}
      <section
        style={{
          background: "var(--bg-page)",
          padding: "100px 0 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Image
          src="/assets/illustration-hero.svg"
          alt=""
          aria-hidden="true"
          width={460}
          height={460}
          style={{
            position: "absolute",
            top: 0,
            right: -40,
            width: 460,
            height: "auto",
            opacity: 0.5,
            pointerEvents: "none",
          }}
        />
        <Image
          src="/assets/illustration-writing.svg"
          alt=""
          aria-hidden="true"
          width={100}
          height={100}
          style={{
            position: "absolute",
            bottom: 40,
            left: 40,
            width: 100,
            height: "auto",
            opacity: 0.3,
            pointerEvents: "none",
          }}
        />
        <div className="container-x" style={{ position: "relative" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              marginBottom: 64,
            }}
          >
            <div className="overline" style={{ marginBottom: 20 }}>
              AI Automation Agency
            </div>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(40px, 6vw, 68px)",
                fontWeight: 500,
                lineHeight: 1.08,
                color: "var(--fg-primary)",
                marginBottom: 24,
                letterSpacing: "-0.5px",
                maxWidth: 740,
              }}
            >
              Automate the work
              <br />
              that slows you down.
            </h1>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 20,
                lineHeight: 1.6,
                color: "var(--fg-secondary)",
                maxWidth: 540,
                marginBottom: 36,
              }}
            >
              We build custom AI workflows and agents that take on your most
              time-consuming processes — so your team can focus on the work
              that matters.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/contact"
                className="btn-primary"
                style={{ fontSize: 16, padding: "13px 28px", borderRadius: 12 }}
              >
                Start a project
              </Link>
              <Link
                href="/case-studies"
                className="btn-secondary"
                style={{ fontSize: 16, padding: "13px 24px", borderRadius: 12 }}
              >
                See case studies
              </Link>
            </div>
            <p
              style={{
                marginTop: 18,
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--fg-tertiary)",
              }}
            >
              Trusted by 40+ companies · Average 65% reduction in manual work
            </p>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "var(--color-near-black)", padding: "48px 0" }}>
        <div className="container-x">
          <div
            className="stats-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}
          >
            {stats.map(([v, l], i) => (
              <div
                key={i}
                style={{
                  padding: "0 32px",
                  borderRight: i < 3 ? "1px solid var(--color-border-dark)" : "none",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 40,
                    fontWeight: 500,
                    color: "var(--color-ivory)",
                    lineHeight: 1.1,
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    color: "var(--color-olive-gray)",
                    marginTop: 6,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES TABS */}
      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x">
          <div style={{ marginBottom: 48, maxWidth: 600 }}>
            <div className="overline">What we build</div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: 500,
                lineHeight: 1.15,
                color: "var(--fg-primary)",
              }}
            >
              Everything your team
              <br />
              can use as automation.
            </h2>
          </div>
          <ServiceTabs />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className="section"
        style={{
          background: "var(--bg-card)",
          borderTop: "1px solid var(--color-border-cream)",
          borderBottom: "1px solid var(--color-border-cream)",
        }}
      >
        <div className="container-x">
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="overline">Process</div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4.5vw, 44px)",
                fontWeight: 500,
                lineHeight: 1.15,
                color: "var(--fg-primary)",
              }}
            >
              From kickoff to live in weeks.
            </h2>
          </div>
          <div
            className="process-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}
          >
            {processSteps.map((step, i) => (
              <div key={i} className="card" style={{ padding: "28px 24px" }}>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 28,
                    fontWeight: 500,
                    color: "var(--color-terracotta)",
                    marginBottom: 14,
                    lineHeight: 1,
                  }}
                >
                  {step.n}
                </div>
                <h4
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 20,
                    fontWeight: 500,
                    color: "var(--fg-primary)",
                    marginBottom: 10,
                  }}
                >
                  {step.title}
                </h4>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: "var(--fg-secondary)",
                  }}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "var(--bg-page)" }}>
        <div className="container-x" style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 48, textAlign: "center" }}>
            <div className="overline">Questions</div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4.5vw, 44px)",
                fontWeight: 500,
                lineHeight: 1.15,
                color: "var(--fg-primary)",
              }}
            >
              Frequently asked questions
            </h2>
          </div>
          <Faq />
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: "var(--color-near-black)", padding: "80px 0" }}>
        <div
          className="container-x"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 40,
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4.5vw, 40px)",
                fontWeight: 500,
                lineHeight: 1.15,
                color: "var(--color-ivory)",
                marginBottom: 14,
              }}
            >
              Ready to get hours back
              <br />
              every week?
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 17,
                lineHeight: 1.65,
                color: "var(--color-olive-gray)",
              }}
            >
              Tell us about your biggest bottleneck. We&apos;ll show you exactly how to automate it.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              href="/contact"
              className="btn-primary"
              style={{ fontSize: 16, padding: "13px 28px", borderRadius: 12 }}
            >
              Book a free audit
            </Link>
            <Link
              href="/case-studies"
              style={{
                background: "transparent",
                color: "var(--color-warm-silver)",
                border: "1px solid var(--color-border-dark)",
                fontFamily: "var(--font-sans)",
                fontSize: 16,
                padding: "13px 24px",
                borderRadius: 12,
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              See results
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 800px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 32px 0 !important; }
          .stats-grid > div { border-right: none !important; }
          .process-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
