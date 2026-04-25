"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { serviceTabs } from "@/lib/content/services";

export default function ServiceTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = serviceTabs[activeTab];

  return (
    <>
      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginBottom: 44,
          background: "#eeece4",
          borderRadius: 9999,
          padding: 5,
          width: "fit-content",
          flexWrap: "wrap",
        }}
      >
        {serviceTabs.map((t, i) => (
          <button
            key={i}
            className={`tab-pill ${activeTab === i ? "active" : ""}`}
            onClick={() => setActiveTab(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div
        className="service-tab-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.2,
              color: "var(--fg-primary)",
              marginBottom: 16,
            }}
          >
            {tab.headline}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 17,
              lineHeight: 1.65,
              color: "var(--fg-secondary)",
              marginBottom: 28,
            }}
          >
            {tab.body}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {tab.points.map((pt, i) => (
              <div
                key={i}
                style={{ display: "flex", gap: 12, alignItems: "flex-start" }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "var(--color-warm-sand)",
                    border: "1px solid var(--color-ring-warm)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--color-terracotta)",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 15,
                    color: "var(--color-charcoal-warm)",
                    lineHeight: 1.55,
                  }}
                >
                  {pt}
                </span>
              </div>
            ))}
          </div>
          <Link href="/services" className="btn-primary" style={{ marginTop: 32 }}>
            Explore all services
          </Link>
        </div>

        {/* Visual */}
        <div
          style={{
            background: "#30302e",
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid #3d3d3a",
            minHeight: 300,
            position: "relative",
          }}
        >
          <Image
            src="/assets/illustration-dark.svg"
            alt=""
            fill
            style={{ objectFit: "cover", opacity: 0.4 }}
          />
          <div style={{ position: "relative", padding: 28 }}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 13,
                color: "#c96442",
                marginBottom: 16,
              }}
            >
              Automatab
            </div>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  background: "#1e1e1c",
                  border: "1px solid #30302e",
                  borderRadius: 8,
                  padding: "10px 14px",
                  marginBottom: 8,
                  opacity: 1 - (i - 1) * 0.15,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 6,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: i === 1 ? "#4caf70" : i === 2 ? "#c96442" : "#87867f",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 11,
                      color: "#b0aea5",
                    }}
                  >
                    Step {i}
                  </span>
                </div>
                <div
                  style={{
                    height: 8,
                    background: "#30302e",
                    borderRadius: 4,
                    width: `${90 - i * 15}%`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .service-tab-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </>
  );
}
