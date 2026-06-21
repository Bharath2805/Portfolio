"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "../../content/portfolio";
import { usePortfolioStore } from "@/store/portfolio-store";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const mode = usePortfolioStore((state) => state.mode);
  const canImmerse = usePortfolioStore((state) => state.canImmerse);
  const setMode = usePortfolioStore((state) => state.setMode);

  return (
    <header className="site-header">
      <Link className="wordmark focus-ring" href="/" aria-label={`${profile.name}, home`}>
        <span className="wordmark-mark" aria-hidden="true">
          BK
        </span>
        <span className="wordmark-text">
          <strong>{profile.name}</strong>
          <span>{profile.title}</span>
        </span>
      </Link>

      <nav aria-label="Main navigation" className="site-nav">
        {navItems.map((item) => (
          <Link
            className="nav-link focus-ring"
            data-active={pathname === item.href || pathname.startsWith(`${item.href}/`)}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {pathname === "/" && (
        <button
          className="mode-toggle focus-ring"
          type="button"
          onClick={() => setMode(mode === "immersive" ? "fast" : "immersive")}
          disabled={mode === "fast" && !canImmerse}
          title={
            mode === "fast" && !canImmerse
              ? "The engine room is disabled on this device or motion preference."
              : undefined
          }
        >
          <span className="status-dot" data-live={mode === "immersive"} aria-hidden="true" />
          {mode === "immersive" ? "2D view" : "Enter the engine room"}
        </button>
      )}
    </header>
  );
}
