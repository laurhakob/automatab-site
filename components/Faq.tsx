"use client";

import { useState } from "react";
import { faqs } from "@/lib/content/faqs";

export default function Faq() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {faqs.map((f, i) => (
        <div key={i} className="faq-item">
          <button
            className="faq-btn"
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            aria-expanded={openFaq === i}
          >
            <span style={{ fontWeight: openFaq === i ? 500 : 400 }}>{f.q}</span>
            <span
              style={{
                fontSize: 20,
                color: "var(--fg-tertiary)",
                lineHeight: 1,
                flexShrink: 0,
                transform: openFaq === i ? "rotate(45deg)" : "none",
                transition: "transform 200ms",
              }}
            >
              +
            </span>
          </button>
          {openFaq === i && <p className="faq-body">{f.a}</p>}
        </div>
      ))}
      <div className="faq-item" style={{ height: 1 }} />
    </div>
  );
}
