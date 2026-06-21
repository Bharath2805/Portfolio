import { machines } from "../../content/portfolio";
import { FlagshipCard } from "@/components/flagship-card";
import { SystemRow } from "@/components/system-row";

const selectedSlugs = ["business-automation", "knowledge-chatbot", "agent-platform"] as const;

const selected = selectedSlugs
  .map((slug) => machines.find((machine) => machine.slug === slug))
  .filter((machine): machine is (typeof machines)[number] => Boolean(machine));

export function WorkShowcase({ compact = false }: { compact?: boolean }) {
  return (
    <div className="work-showcase" data-compact={compact}>
      <section className="flagship-section" aria-labelledby="flagship-heading">
        <div className="showcase-heading" data-reveal>
          <div>
            <p className="eyebrow">Selected systems / 03</p>
            <h2 id="flagship-heading">Three systems, three kinds of leverage.</h2>
          </div>
          <p>
            Chosen for the breadth of the problem solved: operations, knowledge, and coordinated
            agents.
          </p>
        </div>
        <div className="flagship-grid">
          {selected.map((machine, rank) => (
            <FlagshipCard
              machine={machine}
              index={machines.findIndex((item) => item.slug === machine.slug)}
              rank={rank + 1}
              key={machine.slug}
            />
          ))}
        </div>
      </section>

      <section className="machine-directory" aria-labelledby="directory-heading">
        <div className="directory-heading" data-reveal>
          <div>
            <p className="eyebrow">Complete directory / 08 machines</p>
            <h2 id="directory-heading">All systems, one index.</h2>
          </div>
          <p>Selected systems are marked S. The research unit stays sealed.</p>
        </div>
        <div className="system-list">
          {machines.map((machine) => (
            <SystemRow
              machine={machine}
              index={machines.findIndex((item) => item.slug === machine.slug)}
              selected={selectedSlugs.includes(machine.slug as (typeof selectedSlugs)[number])}
              key={machine.slug}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
