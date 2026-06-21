import type { Metadata } from "next";
import {
  certifications,
  education,
  experience,
  languages,
  profile,
  skills,
} from "../../../content/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name} is an ${profile.title} in ${profile.location}, focused on practical automation and AI systems.`,
  openGraph: {
    title: `About ${profile.name}`,
    description: profile.summary,
  },
};

export default function AboutPage() {
  return (
    <main id="main-content" className="page-shell interior-page about-page">
      <header className="page-intro about-intro">
        <p className="eyebrow">Operator profile / {profile.location}</p>
        <h1>Engineering the handoff between data and action.</h1>
        <p>{profile.summary}</p>
      </header>

      <div className="about-grid">
        <section className="about-section skills-section" aria-labelledby="skills-heading">
          <div className="section-title">
            <span>01</span>
            <h2 id="skills-heading">Skills</h2>
          </div>
          <div className="skill-groups">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group" key={group}>
                <h3>{group}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section" aria-labelledby="experience-heading">
          <div className="section-title">
            <span>02</span>
            <h2 id="experience-heading">Experience</h2>
          </div>
          <ol className="timeline">
            {experience.map((item) => (
              <li key={`${item.role}-${item.period}`}>
                <div className="timeline-marker" aria-hidden="true" />
                <div>
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  {"org" in item && item.org ? <p className="timeline-org">{item.org}</p> : null}
                  <p>{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-section" aria-labelledby="education-heading">
          <div className="section-title">
            <span>03</span>
            <h2 id="education-heading">Education</h2>
          </div>
          <div className="credential-list">
            {education.map((item) => (
              <article key={item.degree}>
                <p>{item.period}</p>
                <h3>{item.degree}</h3>
                <span>{item.school}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section compact-section" aria-labelledby="credentials-heading">
          <div className="section-title">
            <span>04</span>
            <h2 id="credentials-heading">Certifications & languages</h2>
          </div>
          <div className="compact-columns">
            <div>
              <h3>Certifications</h3>
              <ul>
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Languages</h3>
              <ul>
                {languages.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
