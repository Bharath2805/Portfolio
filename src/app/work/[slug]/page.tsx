import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { machines, profile } from "../../../../content/portfolio";
import { ProjectSchematic } from "@/components/project-schematic";

type CaseStudyProps = {
  params: Promise<{ slug: string }>;
};

function stackRole(item: string) {
  const value = item.toLowerCase();

  if (
    value.includes("gpt") ||
    value.includes("llm") ||
    value.includes("rag") ||
    value.includes("crewai") ||
    value.includes("vision") ||
    value.includes("agent")
  ) {
    return "Intelligence layer";
  }

  if (
    value.includes("playwright") ||
    value.includes("skyvern") ||
    value.includes("make.com") ||
    value.includes("automation")
  ) {
    return "Automation layer";
  }

  if (
    value.includes("api") ||
    value.includes("crm") ||
    value.includes("accounting") ||
    value.includes("sheets")
  ) {
    return "Integration layer";
  }

  if (value.includes("react") || value.includes("streamlit") || value.includes("vanilla")) {
    return "Interface layer";
  }

  if (
    value.includes("gcp") ||
    value.includes("firebase") ||
    value.includes("vercel") ||
    value.includes("docker") ||
    value.includes("worker")
  ) {
    return "Delivery layer";
  }

  return "Application layer";
}

export function generateStaticParams() {
  return machines.map((machine) => ({ slug: machine.slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const machine = machines.find((item) => item.slug === slug);

  if (!machine) {
    return { title: "Case study not found" };
  }

  return {
    title: machine.name,
    description: machine.oneLiner,
    openGraph: {
      type: "article",
      title: `${machine.name} — ${profile.name}`,
      description: machine.oneLiner,
    },
    twitter: {
      card: "summary_large_image",
      title: machine.name,
      description: machine.oneLiner,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const machine = machines.find((item) => item.slug === slug);

  if (!machine) {
    notFound();
  }

  const index = machines.findIndex((item) => item.slug === slug);
  const isResearch = machine.status === "research";

  return (
    <main id="main-content" className="page-shell case-study case-study-authored">
      <Link className="back-link focus-ring" href="/work">
        <span aria-hidden="true">←</span> Back to all work
      </Link>

      <header className="case-header case-hero" data-reveal>
        <div className="case-meta">
          <span>
            M-{String(index + 1).padStart(2, "0")} / {isResearch ? "Sealed unit" : "Case study"}
          </span>
          <span className="machine-state" data-state={isResearch ? "research" : "live"}>
            <i aria-hidden="true" />
            {isResearch ? "Research in progress" : "Operational"}
          </span>
        </div>
        <div className="case-hero-grid">
          <h1>{machine.name}</h1>
          <p>{machine.oneLiner}</p>
        </div>
      </header>

      <section className="case-schematic-stage" aria-labelledby="signal-trace-heading" data-reveal>
        <div className="case-stage-heading">
          <p className="eyebrow">System trace / abstracted</p>
          <h2 id="signal-trace-heading">
            {isResearch ? "Signal withheld." : "From trigger to finished work."}
          </h2>
          <p>
            {isResearch
              ? "The unit remains sealed while the research is in progress."
              : "A non-confidential schematic of the flow: an input enters, the system coordinates the work, and a usable output leaves."}
          </p>
        </div>
        <ProjectSchematic machine={machine} index={index} variant="hero" signature={!isResearch} />
      </section>

      {isResearch ? (
        <section
          className="sealed-case authored-sealed-case"
          aria-labelledby="sealed-heading"
          data-reveal
        >
          <div className="sealed-glyph" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div>
            <p className="eyebrow">Sealed research unit</p>
            <h2 id="sealed-heading">Research in progress.</h2>
            <p>{machine.outcome}</p>
          </div>
        </section>
      ) : (
        <>
          <div className="case-story">
            <section className="story-beat story-problem" data-reveal>
              <div className="story-index">
                <span>01</span>
                <i aria-hidden="true" />
                <p>Problem</p>
              </div>
              <div>
                <p className="section-number">Before the system</p>
                <h2>Work was getting trapped in the handoff.</h2>
                <p>{machine.problem}</p>
              </div>
            </section>

            <section className="story-beat story-approach" data-reveal>
              <div className="story-index">
                <span>02</span>
                <i aria-hidden="true" />
                <p>Approach</p>
              </div>
              <div>
                <p className="section-number">The working system</p>
                <h2>One connected flow replaced the repeated steps.</h2>
                <p>{machine.approach}</p>
              </div>
            </section>
          </div>

          <section className="outcome-callout" aria-labelledby="outcome-heading" data-reveal>
            <div>
              <p className="eyebrow">03 / Operational impact</p>
              <h2 id="outcome-heading">The handoff became the system.</h2>
            </div>
            <blockquote>{machine.outcome}</blockquote>
          </section>

          <section className="case-components" aria-labelledby="components-heading" data-reveal>
            <div className="components-intro">
              <p className="eyebrow">System components</p>
              <h2 id="components-heading">Each tool has a job in the flow.</h2>
              <p>The stack is shown by responsibility, not as a collection of badges.</p>
            </div>
            <ol className="annotated-stack">
              {machine.stack.map((item, stackIndex) => (
                <li key={item}>
                  <span>{String(stackIndex + 1).padStart(2, "0")}</span>
                  <div>
                    <small>{stackRole(item)}</small>
                    <strong>{item}</strong>
                  </div>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      <nav
        className="case-pagination authored-pagination"
        aria-label="Case study navigation"
        data-reveal
      >
        <Link
          className="case-nav-link focus-ring"
          href={`/work/${machines[(index - 1 + machines.length) % machines.length].slug}`}
        >
          <span>← Previous machine</span>
          <strong>{machines[(index - 1 + machines.length) % machines.length].name}</strong>
        </Link>
        <Link
          className="case-nav-link next focus-ring"
          href={`/work/${machines[(index + 1) % machines.length].slug}`}
        >
          <span>Next machine →</span>
          <strong>{machines[(index + 1) % machines.length].name}</strong>
        </Link>
      </nav>
    </main>
  );
}
