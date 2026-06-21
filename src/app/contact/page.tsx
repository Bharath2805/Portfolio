import type { Metadata } from "next";
import { profile } from "../../../content/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} about AI, machine learning, and automation engineering.`,
  openGraph: {
    title: `Contact ${profile.name}`,
    description: `Start a conversation about AI, machine learning, and automation engineering.`,
  },
};

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "GitHub",
    value: "Bharath2805",
    href: profile.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Bharath Kumar Reddy Gorla",
    href: profile.linkedin,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <main id="main-content" className="page-shell interior-page contact-page">
      <header className="page-intro">
        <p className="eyebrow">Open channel / {profile.location}</p>
        <h1>Let&apos;s remove a bottleneck.</h1>
        <p>
          If you&apos;re working on a process that should be faster, clearer, or less manual, tell
          me where it gets stuck.
        </p>
      </header>

      <section className="contact-panel" aria-labelledby="contact-channels">
        <div className="contact-panel-header">
          <h2 id="contact-channels">Contact channels</h2>
          <span>
            <i aria-hidden="true" />
            Receiving
          </span>
        </div>
        <div className="contact-list">
          {channels.map((channel, index) => (
            <a
              className="contact-row focus-ring"
              href={channel.href}
              key={channel.label}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noreferrer" : undefined}
            >
              <span className="contact-index">0{index + 1}</span>
              <span>
                <small>{channel.label}</small>
                <strong>{channel.value}</strong>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
