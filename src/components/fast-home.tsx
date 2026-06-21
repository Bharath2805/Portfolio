import Link from "next/link";
import { machines, profile } from "../../content/portfolio";
import { ProjectSchematic } from "@/components/project-schematic";
import { WorkShowcase } from "@/components/work-showcase";

export function FastHome() {
  const liveCount = machines.filter((machine) => machine.status === "live").length;

  return (
    <main id="main-content" className="page-shell fast-home">
      <section className="hero authored-hero" aria-labelledby="home-heading">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            System online <span aria-hidden="true">/</span> {profile.location}
          </p>
          <h1 id="home-heading">
            I build automation that moves work{" "}
            <span className="signal-text">all the way through.</span>
          </h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="button-row">
            <Link className="button primary focus-ring" href="/work">
              View work
            </Link>
            <Link className="button secondary focus-ring" href="/about">
              About me
            </Link>
          </div>
        </div>
        <aside
          className="hero-instrument authored-instrument"
          aria-label="Portfolio system summary"
          data-reveal
        >
          <div className="instrument-heading">
            <span>Engine signal / M-01</span>
            <span className="instrument-live">
              <i aria-hidden="true" />
              Live
            </span>
          </div>
          <ProjectSchematic machine={machines[0]} index={0} variant="hero" signature />
          <dl>
            <div>
              <dt>Operational machines</dt>
              <dd>{String(liveCount).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>Research units</dt>
              <dd>01</dd>
            </div>
            <div>
              <dt>Primary signal</dt>
              <dd>Data → action</dd>
            </div>
          </dl>
        </aside>
      </section>

      <WorkShowcase compact />
    </main>
  );
}
