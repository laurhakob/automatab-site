"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="page-enter"
        style={{
          minHeight: 320,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 440 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "rgba(201,100,66,0.10)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
              fontSize: 24,
              color: "var(--color-terracotta)",
            }}
          >
            ✓
          </div>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 36,
              fontWeight: 500,
              color: "var(--fg-primary)",
              marginBottom: 14,
            }}
          >
            We&apos;ll be in touch.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--fg-secondary)",
            }}
          >
            Thanks for reaching out. Someone from the team will reply within one business day.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div
        className="contact-name-row"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div>
          <label className="field-label" htmlFor="name">Full name</label>
          <input
            id="name"
            className="input"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Ada Lovelace"
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Work email</label>
          <input
            id="email"
            className="input"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="ada@company.com"
            required
          />
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label className="field-label" htmlFor="company">Company</label>
        <input
          id="company"
          className="input"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
          placeholder="Company name"
        />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label className="field-label" htmlFor="service">What are you looking for?</label>
        <select
          id="service"
          className="input"
          value={form.service}
          onChange={(e) => update("service", e.target.value)}
        >
          <option value="">Select a service…</option>
          <option>Workflow automation</option>
          <option>AI agent development</option>
          <option>System integrations</option>
          <option>Process consulting</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div style={{ marginBottom: 24 }}>
        <label className="field-label" htmlFor="message">Tell us about the problem</label>
        <textarea
          id="message"
          className="input"
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Describe the process you'd like to automate, how much time it takes, and any tools already in use…"
          style={{ resize: "vertical", minHeight: 120 }}
        />
      </div>
      <button
        type="submit"
        className="btn-primary"
        style={{ fontSize: 16, padding: "13px 32px", borderRadius: 12 }}
      >
        Send message
      </button>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          color: "var(--fg-tertiary)",
          marginTop: 14,
        }}
      >
        We reply within one business day. No sales calls without your consent.
      </p>

      <style>{`
        @media (max-width: 640px) {
          .contact-name-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}
