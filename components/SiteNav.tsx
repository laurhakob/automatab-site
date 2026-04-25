"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/content/nav";

export default function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(245,244,237,0.92)" : "var(--bg-page)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1px solid var(--color-border-cream)",
        transition: "background 200ms",
      }}
    >
      <div
        className="container-x"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 60,
          gap: 24,
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 20,
            fontWeight: 500,
            color: "var(--fg-primary)",
            letterSpacing: "-0.3px",
          }}
        >
          Automatab
        </Link>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  color: active ? "var(--fg-primary)" : "var(--fg-secondary)",
                  fontWeight: active ? 500 : 400,
                  transition: "color 100ms",
                  padding: "4px 0",
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link
            href="/contact"
            className="btn-secondary"
            style={{ fontSize: 14, padding: "8px 18px" }}
          >
            Get in touch
          </Link>
          <Link
            href="/contact"
            className="btn-primary"
            style={{ fontSize: 14, padding: "8px 18px" }}
          >
            Start a project
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
