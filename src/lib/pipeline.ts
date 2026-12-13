// Deterministic layout for the hero "pipeline" scene.
// Shared by the WebGL scene and the static SVG poster so the hand-off between them is seamless.

export type Stage = { key: string; label: string; count: number; kind: "data" | "model" | "gate" | "out" };
export type PNode = { id: number; stage: number; x: number; y: number; z: number };
export type PEdge = { id: number; a: number; b: number; cx: number; cy: number; cz: number };

export const STAGES: Stage[] = [
  { key: "sources", label: "sources", count: 7, kind: "data" },
  { key: "ingest", label: "ingest", count: 5, kind: "data" },
  { key: "index", label: "index", count: 6, kind: "data" },
  { key: "model", label: "model", count: 3, kind: "model" },
  { key: "validate", label: "validate", count: 3, kind: "gate" },
  { key: "answer", label: "answer", count: 2, kind: "out" },
];

export const X_MIN = -6;
export const X_MAX = 6;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildPipeline(seed = 7) {
  const rand = mulberry32(seed);
  const nodes: PNode[] = [];
  const byStage: number[][] = [];
  const step = (X_MAX - X_MIN) / (STAGES.length - 1);

  STAGES.forEach((stage, s) => {
    const ids: number[] = [];
    const height = Math.min(4.6, 0.85 * stage.count);
    for (let i = 0; i < stage.count; i++) {
      const t = stage.count === 1 ? 0.5 : i / (stage.count - 1);
      const y = (t - 0.5) * height + (rand() - 0.5) * 0.35;
      const x = X_MIN + s * step + (rand() - 0.5) * 0.45;
      const z = (rand() - 0.5) * 1.4;
      const id = nodes.length;
      nodes.push({ id, stage: s, x, y, z });
      ids.push(id);
    }
    byStage.push(ids);
  });

  const edges: PEdge[] = [];
  const addEdge = (a: number, b: number) => {
    if (edges.some((e) => e.a === a && e.b === b)) return;
    const na = nodes[a];
    const nb = nodes[b];
    edges.push({
      id: edges.length,
      a,
      b,
      cx: (na.x + nb.x) / 2,
      cy: (na.y + nb.y) / 2 + (rand() - 0.5) * 0.9,
      cz: (na.z + nb.z) / 2 + (rand() - 0.5) * 1.2,
    });
  };

  for (let s = 0; s < STAGES.length - 1; s++) {
    const from = byStage[s];
    const to = byStage[s + 1];
    from.forEach((a) => {
      const links = 1 + (rand() < 0.45 ? 1 : 0);
      for (let k = 0; k < links; k++) addEdge(a, to[Math.floor(rand() * to.length)]);
    });
    // every downstream node needs at least one input
    to.forEach((b) => {
      if (!edges.some((e) => e.b === b)) addEdge(from[Math.floor(rand() * from.length)], b);
    });
  }

  const outgoing: number[][] = nodes.map((n) => edges.filter((e) => e.a === n.id).map((e) => e.id));
  return { nodes, edges, byStage, outgoing };
}

/** Point on the quadratic Bézier of an edge at t in [0, 1]. */
export function edgePoint(nodes: PNode[], e: PEdge, t: number, out: [number, number, number]) {
  const a = nodes[e.a];
  const b = nodes[e.b];
  const u = 1 - t;
  out[0] = u * u * a.x + 2 * u * t * e.cx + t * t * b.x;
  out[1] = u * u * a.y + 2 * u * t * e.cy + t * t * b.y;
  out[2] = u * u * a.z + 2 * u * t * e.cz + t * t * b.z;
  return out;
}
