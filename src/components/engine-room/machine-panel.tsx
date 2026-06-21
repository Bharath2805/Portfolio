"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import type { Machine } from "../../../content/portfolio";

export function MachinePanel({
  machine,
  onClose,
}: {
  machine: Machine | null;
  onClose: () => void;
}) {
  const isResearch = machine?.status === "research";

  return (
    <AnimatePresence>
      {machine ? (
        <>
          <motion.button
            className="panel-scrim"
            aria-label="Close case study panel"
            type="button"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="machine-panel"
            aria-label={`${machine.name} case study preview`}
            aria-modal="true"
            role="dialog"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <div className="panel-heading">
              <span>{isResearch ? "Sealed research unit" : "Machine powered"}</span>
              <button className="panel-close focus-ring" type="button" onClick={onClose}>
                Close
              </button>
            </div>
            <div className="panel-body">
              <p className="eyebrow">{isResearch ? "Research in progress" : "Case study"}</p>
              <h2>{machine.name}</h2>
              <p className="panel-one-liner">{machine.oneLiner}</p>

              {isResearch ? (
                <div className="panel-sealed">
                  <div aria-hidden="true" />
                  <p>{machine.outcome}</p>
                </div>
              ) : (
                <>
                  <dl className="panel-readout">
                    <div>
                      <dt>Problem</dt>
                      <dd>{machine.problem}</dd>
                    </div>
                    <div>
                      <dt>Approach</dt>
                      <dd>{machine.approach}</dd>
                    </div>
                    <div>
                      <dt>Outcome</dt>
                      <dd>{machine.outcome}</dd>
                    </div>
                  </dl>
                  <ul className="chip-list" aria-label="Technology stack">
                    {machine.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              <Link className="button primary focus-ring panel-link" href={`/work/${machine.slug}`}>
                View full case study
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
