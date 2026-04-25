import { footerColumns } from "@/lib/content/nav";

export default function SiteFooter() {
  return (
    <footer
      style={{
        background: "var(--color-near-black)",
        borderTop: "1px solid var(--color-border-dark)",
        padding: "64px 40px 40px",
      }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            gap: 64,
            marginBottom: 56,
            flexWrap: "wrap",
          }}
        >
          <div style={{ minWidth: 220, flexShrink: 0 }}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 20,
                fontWeight: 500,
                color: "var(--color-ivory)",
                marginBottom: 12,
              }}
            >
              Automatab
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                lineHeight: 1.65,
                color: "var(--color-olive-gray)",
                maxWidth: 220,
              }}
            >
              AI automation for companies that want to move faster without
              breaking things.
            </p>
            <div style={{ marginTop: 24, display: "flex", gap: 10 }}>
              {["Li", "X", "Gh"].map((s) => (
                <div
                  key={s}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 6,
                    border: "1px solid var(--color-border-dark)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    fontWeight: 500,
                    color: "var(--color-olive-gray)",
                    cursor: "pointer",
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 52,
              flex: 1,
              flexWrap: "wrap",
            }}
          >
            {footerColumns.map((col) => (
              <div key={col.title}>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "var(--color-ivory)",
                    marginBottom: 16,
                    letterSpacing: "0.12px",
                  }}
                >
                  {col.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {col.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 13,
                        color: "var(--color-olive-gray)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="divider-dark" style={{ marginBottom: 24 }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              color: "var(--color-dark-warm)",
            }}
          >
            © 2026 Automatab, Inc. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <span
                key={l}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  color: "var(--color-dark-warm)",
                  cursor: "pointer",
                }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
