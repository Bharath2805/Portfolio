import Link from "next/link";
import type { Machine } from "../../content/portfolio";
import { ProjectSchematic } from "@/components/project-schematic";

export function SystemRow({
  machine,
  index,
  selected = false,
}: {
  machine: Machine;
  index: number;
  selected?: boolean;
}) {
  const isResearch = machine.status === "research";

  return (
    <article className="system-row" data-research={isResearch} data-selected={selected} data-reveal>
      <div className="system-row-index">
        <span>
          M-{String(index + 1).padStart(2, "0")}
          {selected ? " / S" : ""}
        </span>
        <i aria-hidden="true" />
      </div>
      <div className="system-row-copy">
        <h3>
          <Link className="card-link focus-ring" href={`/work/${machine.slug}`}>
            {machine.name}
          </Link>
        </h3>
        <p>{machine.oneLiner}</p>
      </div>
      <ProjectSchematic machine={machine} index={index} variant="compact" />
      <div className="system-row-end">
        <span className="machine-state" data-state={isResearch ? "research" : "live"}>
          <span aria-hidden="true" />
          {isResearch ? "Sealed / 2026" : "Operational"}
        </span>
        <Link className="trace-link focus-ring" href={`/work/${machine.slug}`}>
          Open <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
