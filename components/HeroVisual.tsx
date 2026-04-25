export default function HeroVisual() {
  const workflows = [
    { name: "Lead enrichment pipeline", status: "Running", pct: 78, col: "#4caf70" },
    { name: "Invoice processing agent", status: "Running", pct: 55, col: "#4caf70" },
    { name: "Support ticket classifier", status: "Running", pct: 92, col: "#c96442" },
    { name: "Weekly report generator", status: "Scheduled", pct: 0, col: "#87867f" },
  ];

  return (
    <div
      style={{
        background: "#1e1e1c",
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid #30302e",
        boxShadow: "rgba(0,0,0,0.20) 0px 16px 64px",
        position: "relative",
      }}
    >
      {/* Window chrome */}
      <div
        style={{
          background: "#141413",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderBottom: "1px solid #30302e",
        }}
      >
        {["#c96442", "#e8a000", "#4caf70"].map((c, i) => (
          <div
            key={i}
            style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }}
          />
        ))}
        <div style={{ flex: 1, marginLeft: 8 }}>
          <div
            style={{
              background: "#30302e",
              borderRadius: 5,
              height: 22,
              width: 240,
              display: "flex",
              alignItems: "center",
              paddingLeft: 10,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                color: "#5e5d59",
              }}
            >
              automatab.io/dashboard
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className="hero-visual-body"
        style={{ padding: "20px 24px", display: "flex", gap: 20, minHeight: 320 }}
      >
        {/* Sidebar */}
        <div
          className="hero-visual-sidebar"
          style={{
            width: 160,
            flexShrink: 0,
            borderRight: "1px solid #30302e",
            paddingRight: 16,
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 13,
              fontWeight: 500,
              color: "#c96442",
              marginBottom: 20,
            }}
          >
            Automatab
          </div>
          {["Workflows", "Agents", "Integrations", "Analytics", "Settings"].map((item, i) => (
            <div
              key={item}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                color: i === 0 ? "#faf9f5" : "#5e5d59",
                padding: "6px 10px",
                borderRadius: 6,
                background: i === 0 ? "#30302e" : "transparent",
                marginBottom: 2,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main panel */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              color: "#5e5d59",
              marginBottom: 14,
            }}
          >
            Active workflows — 12 running
          </div>
          {workflows.map((w, i) => (
            <div
              key={i}
              style={{
                background: "#141413",
                borderRadius: 8,
                padding: "10px 14px",
                marginBottom: 8,
                border: "1px solid #30302e",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: w.pct ? 8 : 0,
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 12,
                    color: "#b0aea5",
                  }}
                >
                  {w.name}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 10,
                    color: w.col,
                    background: `${w.col}18`,
                    padding: "2px 7px",
                    borderRadius: 99,
                  }}
                >
                  {w.status}
                </span>
              </div>
              {w.pct > 0 && (
                <div
                  style={{
                    height: 3,
                    background: "#30302e",
                    borderRadius: 2,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${w.pct}%`,
                      background: w.col,
                      borderRadius: 2,
                    }}
                  />
                </div>
              )}
            </div>
          ))}

          {/* Mini stat row */}
          <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
            {[
              ["4.2k", "Tasks today"],
              ["99.8%", "Uptime"],
              ["—2.4h", "Time saved"],
            ].map(([v, l]) => (
              <div
                key={l}
                style={{
                  flex: "1 1 80px",
                  background: "#141413",
                  border: "1px solid #30302e",
                  borderRadius: 8,
                  padding: "10px 12px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#faf9f5",
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 10,
                    color: "#5e5d59",
                    marginTop: 2,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-visual-sidebar { display: none; }
        }
      `}</style>
    </div>
  );
}
