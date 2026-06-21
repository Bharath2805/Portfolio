"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "../../content/portfolio";
import { usePortfolioStore } from "@/store/portfolio-store";

export function SiteFooter() {
  const pathname = usePathname();
  const mode = usePortfolioStore((state) => state.mode);

  if (pathname === "/" && mode === "immersive") {
    return null;
  }

  return (
    <footer className="site-footer">
      <p>
        <span className="footer-status" aria-hidden="true" />
        Available in {profile.location}
      </p>
      <nav aria-label="Contact links">
        <a className="text-link focus-ring" href={`mailto:${profile.email}`}>
          Email
        </a>
        <a className="text-link focus-ring" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          className="text-link focus-ring"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <Link className="text-link focus-ring" href="/contact">
          Contact
        </Link>
      </nav>
    </footer>
  );
}
