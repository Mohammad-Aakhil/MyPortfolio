"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { buildPipeline, edgePoint, STAGES } from "@/lib/pipeline";

const C_ACCENT = new THREE.Color("#76b900");
const C_SKY = new THREE.Color("#7cc4ff");
const C_PAPER = new THREE.Color("#eeebe1");
const C_CORAL = new THREE.Color("#ff7a66");
const C_LINE = new THREE.Color("#eeebe1");

const PARTICLES = 72;
const SEGMENTS = 18;
const MODEL_STAGE = STAGES.findIndex((s) => s.kind === "model");
const GATE_STAGE = STAGES.findIndex((s) => s.kind === "gate");
const REJECT_RATE = 0.2;
const FALL_TIME = 1.3;

type Vec3 = [number, number, number];

// Scratch objects reused every frame (one scene per page, so module scope is fine).
const dummy = new THREE.Object3D();
const tmp: Vec3 = [0, 0, 0];

/** Particle state in typed arrays, mutated in the frame loop with no React state per frame. */
class Sim {
  edge = new Int32Array(PARTICLES);
  t = new Float32Array(PARTICLES);
  speed = new Float32Array(PARTICLES);
  falling = new Uint8Array(PARTICLES);
  life = new Float32Array(PARTICLES);
  fallPos = new Float32Array(PARTICLES * 3);

  constructor(
    private firstEdges: number[],
    edgeCount: number,
  ) {
    for (let i = 0; i < PARTICLES; i++) {
      this.edge[i] = Math.floor(Math.random() * edgeCount);
      this.t[i] = Math.random();
      this.speed[i] = 0.9 + Math.random() * 0.8;
    }
  }

  respawn(i: number) {
    this.edge[i] = this.firstEdges[Math.floor(Math.random() * this.firstEdges.length)];
    this.t[i] = 0;
    this.falling[i] = 0;
    this.life[i] = 0;
  }
}

function Pipeline() {
  const data = useMemo(() => buildPipeline(), []);
  const { nodes, edges, byStage, outgoing } = data;

  const group = useRef<THREE.Group>(null);
  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const particleMesh = useRef<THREE.InstancedMesh>(null);

  // Curved edges sampled into line segments, plus an arc length per edge for constant particle speed.
  const { lineGeometry, lengths } = useMemo(() => {
    const pos = new Float32Array(edges.length * SEGMENTS * 6);
    const lens = new Float32Array(edges.length);
    const p: Vec3 = [0, 0, 0];
    const q: Vec3 = [0, 0, 0];
    let k = 0;
    edges.forEach((e, i) => {
      let len = 0;
      for (let s = 0; s < SEGMENTS; s++) {
        edgePoint(nodes, e, s / SEGMENTS, p);
        edgePoint(nodes, e, (s + 1) / SEGMENTS, q);
        pos.set(p, k);
        pos.set(q, k + 3);
        k += 6;
        len += Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
      }
      lens[i] = len;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return { lineGeometry: geo, lengths: lens };
  }, [edges, nodes]);

  const simRef = useRef<Sim | null>(null);

  useLayoutEffect(() => {
    simRef.current = new Sim(
      byStage[0].flatMap((n) => outgoing[n]),
      edges.length,
    );
    const mesh = nodeMesh.current;
    if (!mesh) return;
    nodes.forEach((n, i) => {
      const kind = STAGES[n.stage].kind;
      const scale = kind === "model" ? 1.7 : kind === "out" ? 1.45 : 1;
      dummy.position.set(n.x, n.y, n.z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, kind === "data" ? C_ACCENT : kind === "model" ? C_SKY : C_PAPER);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    const pm = particleMesh.current;
    if (pm) {
      for (let i = 0; i < PARTICLES; i++) pm.setColorAt(i, C_ACCENT);
      if (pm.instanceColor) pm.instanceColor.needsUpdate = true;
    }
  }, [nodes, edges.length, byStage, outgoing]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = group.current;
    const pm = particleMesh.current;
    const sim = simRef.current;
    if (!g || !pm || !sim) return;

    // Cursor parallax plus a scroll-linked tilt as the hero leaves the viewport.
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    g.rotation.y += (state.pointer.x * 0.22 - 0.12 - g.rotation.y) * 0.04;
    g.rotation.x += (-state.pointer.y * 0.12 + scroll * 0.45 - g.rotation.x) * 0.04;
    g.rotation.z = Math.sin(state.clock.elapsedTime * 0.12) * 0.025;

    for (let i = 0; i < PARTICLES; i++) {
      let color = C_ACCENT;
      let scale = 1;

      if (sim.falling[i]) {
        sim.life[i] += dt;
        const k = i * 3;
        sim.fallPos[k] += dt * 0.25;
        sim.fallPos[k + 1] -= dt * (0.6 + sim.life[i] * 1.6);
        dummy.position.set(sim.fallPos[k], sim.fallPos[k + 1], sim.fallPos[k + 2]);
        scale = Math.max(0, 1 - sim.life[i] / FALL_TIME);
        color = C_CORAL;
        if (sim.life[i] >= FALL_TIME) sim.respawn(i);
      } else {
        const e = sim.edge[i];
        sim.t[i] += (sim.speed[i] * dt) / lengths[e];
        if (sim.t[i] >= 1) {
          const arrived = edges[e].b;
          const stage = nodes[arrived].stage;
          const next = outgoing[arrived];
          if (stage === GATE_STAGE && Math.random() < REJECT_RATE) {
            const n = nodes[arrived];
            sim.falling[i] = 1;
            sim.life[i] = 0;
            sim.fallPos.set([n.x, n.y, n.z], i * 3);
          } else if (next.length === 0) {
            sim.respawn(i);
          } else {
            sim.edge[i] = next[Math.floor(Math.random() * next.length)];
            sim.t[i] = 0;
          }
        }
        if (!sim.falling[i]) {
          const edge = edges[sim.edge[i]];
          edgePoint(nodes, edge, Math.min(sim.t[i], 1), tmp);
          dummy.position.set(tmp[0], tmp[1], tmp[2]);
          const fromStage = nodes[edge.a].stage;
          color = fromStage >= GATE_STAGE ? C_PAPER : fromStage >= MODEL_STAGE ? C_SKY : C_ACCENT;
        } else {
          const k = i * 3;
          dummy.position.set(sim.fallPos[k], sim.fallPos[k + 1], sim.fallPos[k + 2]);
          color = C_CORAL;
        }
      }

      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      pm.setMatrixAt(i, dummy.matrix);
      pm.setColorAt(i, color);
    }
    pm.instanceMatrix.needsUpdate = true;
    if (pm.instanceColor) pm.instanceColor.needsUpdate = true;
  });

  const gates = nodes.filter((n) => STAGES[n.stage].kind === "gate");

  return (
    <group ref={group} scale={0.92}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={C_LINE} transparent opacity={0.16} depthWrite={false} />
      </lineSegments>

      <instancedMesh ref={nodeMesh} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {gates.map((n) => (
        <mesh key={n.id} position={[n.x, n.y, n.z]}>
          <torusGeometry args={[0.28, 0.008, 6, 48]} />
          <meshBasicMaterial color={C_ACCENT} transparent opacity={0.6} toneMapped={false} />
        </mesh>
      ))}

      <instancedMesh ref={particleMesh} args={[undefined, undefined, PARTICLES]}>
        <sphereGeometry args={[0.04, 8, 6]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

export default function HeroScene({ active, onReady }: { active: boolean; onReady?: () => void }) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={dpr}
      camera={{ position: [0, 0, 10.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <fog attach="fog" args={["#0c0d0a", 9.5, 15]} />
      <Pipeline />
    </Canvas>
  );
}
