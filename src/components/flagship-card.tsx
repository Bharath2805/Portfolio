import Link from "next/link";
import type { Machine } from "../../content/portfolio";
import { ProjectSchematic } from "@/components/project-schematic";

type FlagshipCardProps = {
  machine: Machine;
  index: number;
  rank: number;
};

export function FlagshipCard({ machine, index, rank }: FlagshipCardProps) {
  return (
    <article className="flagship-card" data-rank={rank} data-reveal>
      <div className="flagship-visual">
        <ProjectSchematic machine={machine} index={index} variant="full" signature={rank === 1} />
      </div>
      <div className="flagship-copy">
        <div className="card-topline">
          <span className="machine-index">M-{String(index + 1).padStart(2, "0")} / Selected</span>
          <span className="machine-state" data-state="live">
            <span aria-hidden="true" />
            Operational
          </span>
        </div>
        <h3>
          <Link className="card-link focus-ring" href={`/work/${machine.slug}`}>
            {machine.name}
          </Link>
        </h3>
        <p>{machine.oneLiner}</p>
        <div className="flagship-footer">
          <ul aria-label="Technology stack">
            {machine.stack.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="trace-link focus-ring" href={`/work/${machine.slug}`}>
            Trace this system <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
