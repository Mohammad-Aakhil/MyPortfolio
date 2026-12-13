import { buildPipeline, STAGES } from "@/lib/pipeline";

const COLORS = {
  data: "var(--color-accent)",
  model: "var(--color-sky)",
  gate: "var(--color-paper)",
  out: "var(--color-paper)",
} as const;

/**
 * Static SVG rendering of the same pipeline the WebGL scene draws.
 * Shown on first paint, on small screens, with reduced motion or Save-Data, and when WebGL is unavailable.
 */
export default function HeroPoster({ className = "" }: { className?: string }) {
  const { nodes, edges } = buildPipeline();
  // Flip y for SVG coordinates and fake a little depth from z.
  const px = (x: number, z: number) => x * (1 + z * 0.03);
  const py = (y: number, z: number) => -y * (1 + z * 0.03);

  return (
    <svg
      viewBox="-7 -3.4 14 6.8"
      className={className}
      role="img"
      aria-label="Diagram of a data pipeline: sources, ingest, index, model, validate, answer"
    >
      <g fill="none" strokeLinecap="round">
        {edges.map((e) => {
          const a = nodes[e.a];
          const b = nodes[e.b];
          const d = `M${px(a.x, a.z)} ${py(a.y, a.z)} Q${px(e.cx, e.cz)} ${py(e.cy, e.cz)} ${px(b.x, b.z)} ${py(b.y, b.z)}`;
          const kind = STAGES[nodes[e.b].stage].kind;
          return (
            <g key={e.id}>
              <path d={d} stroke="var(--color-paper)" strokeOpacity={0.14} strokeWidth={0.018} />
              <path
                d={d}
                className="pipe-flow"
                stroke={kind === "data" ? "var(--color-accent)" : "var(--color-sky)"}
                strokeOpacity={0.75}
                strokeWidth={0.035}
                strokeDasharray="0.12 3.2"
                style={{ ["--d" as string]: `${-((e.id * 0.37) % 2.4)}s` }}
              />
            </g>
          );
        })}
      </g>
      <g>
        {nodes.map((n) => {
          const kind = STAGES[n.stage].kind;
          const r = kind === "model" ? 0.15 : kind === "out" ? 0.13 : 0.09;
          return (
            <g key={n.id}>
              {kind === "gate" && (
                <circle
                  cx={px(n.x, n.z)}
                  cy={py(n.y, n.z)}
                  r={0.26}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeOpacity={0.55}
                  strokeWidth={0.02}
                  strokeDasharray="0.06 0.06"
                />
              )}
              <circle cx={px(n.x, n.z)} cy={py(n.y, n.z)} r={r} fill={COLORS[kind]} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
