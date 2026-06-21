import type { Machine } from "../../content/portfolio";

type ProjectSchematicProps = {
  machine: Machine;
  index: number;
  variant?: "compact" | "full" | "hero";
  signature?: boolean;
};

const paths = [
  "M90 190 C175 190 176 96 272 96 S382 190 454 190 S560 118 710 118",
  "M90 104 C192 104 174 224 286 224 S398 128 474 128 S586 224 710 224",
  "M90 224 C175 224 190 120 286 120 S384 224 476 224 S566 94 710 94",
  "M90 150 C194 150 206 82 292 82 S380 258 478 258 S594 150 710 150",
  "M90 94 C184 94 202 260 292 260 S396 142 480 142 S590 244 710 244",
  "M90 230 C190 230 196 76 292 76 S396 184 482 184 S590 118 710 118",
  "M90 124 C176 124 196 236 286 236 S386 92 476 92 S590 206 710 206",
  "M90 180 C192 180 198 116 288 116 S390 242 480 242 S590 154 710 154",
] as const;

const branchPaths = [
  "M272 96 C322 96 312 270 386 270 H520",
  "M286 224 C340 224 336 72 414 72 H538",
  "M286 120 C344 120 338 276 426 276 H560",
  "M292 82 C352 82 346 188 416 188 H548",
  "M292 260 C352 260 350 74 424 74 H566",
  "M292 76 C350 76 350 268 438 268 H574",
  "M286 236 C350 236 348 164 428 164 H568",
  "M288 116 C354 116 350 278 438 278 H572",
] as const;

export function ProjectSchematic({
  machine,
  index,
  variant = "compact",
  signature = false,
}: ProjectSchematicProps) {
  const isResearch = machine.status === "research";
  const safeIndex = index % paths.length;
  const titleId = `schematic-${machine.slug}-${variant}`;

  return (
    <figure
      className="project-schematic"
      data-research={isResearch}
      data-signature={signature}
      data-variant={variant}
    >
      <svg
        viewBox="0 0 800 360"
        role="img"
        aria-labelledby={titleId}
        preserveAspectRatio="xMidYMid meet"
      >
        <title id={titleId}>{`Abstract signal flow for ${machine.name}`}</title>
        <defs>
          <pattern
            id={`grid-${machine.slug}-${variant}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path d="M32 0H0V32" className="schematic-grid-line" />
          </pattern>
          <filter
            id={`glow-${machine.slug}-${variant}`}
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect
          width="800"
          height="360"
          fill={`url(#grid-${machine.slug}-${variant})`}
          className="schematic-grid"
        />
        <path d={paths[safeIndex]} pathLength="1" className="schematic-conduit" />
        <path d={branchPaths[safeIndex]} pathLength="1" className="schematic-branch" />

        {isResearch ? (
          <g className="schematic-sealed">
            <rect x="304" y="88" width="192" height="184" rx="4" />
            <path d="M320 104L480 256M480 104L320 256" />
            <rect x="346" y="134" width="108" height="92" rx="2" />
          </g>
        ) : (
          <>
            <g className="schematic-input">
              <circle cx="90" cy={safeIndex % 2 === 0 ? 190 : 104} r="22" />
              <circle cx="90" cy={safeIndex % 2 === 0 ? 190 : 104} r="5" />
            </g>
            <g className="schematic-engine">
              <rect x="340" y="132" width="120" height="96" rx="4" />
              <rect x="358" y="150" width="84" height="60" rx="2" />
              <path d="M376 170H424M376 190H410" />
            </g>
            <g className="schematic-output">
              <path d="M710 86L746 118L710 150L674 118Z" />
              <circle cx="710" cy="118" r="6" />
            </g>
            <circle
              className="schematic-pulse"
              cx="90"
              cy={safeIndex % 2 === 0 ? 190 : 104}
              r="7"
              filter={`url(#glow-${machine.slug}-${variant})`}
            />
          </>
        )}

        {variant !== "compact" ? (
          <g className="schematic-labels" aria-hidden="true">
            <text x="64" y="318">
              01 / INPUT
            </text>
            <text x="344" y="318">
              {isResearch ? "02 / SEALED" : "02 / TRANSFORM"}
            </text>
            <text x="650" y="318">
              {isResearch ? "03 / PENDING" : "03 / OUTPUT"}
            </text>
          </g>
        ) : null}
      </svg>
      {variant === "hero" ? (
        <figcaption>
          <span>Live integration trace</span>
          <span>{isResearch ? "Signal withheld" : "Input → transformation → output"}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
