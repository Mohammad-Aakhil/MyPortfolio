"use client";

import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import { useId, useState, type KeyboardEvent } from "react";
import type { IconData } from "@/lib/icons";

export type SkillView = { name: string; used: string[]; icon: IconData };
export type CategoryView = { id: string; label: string; blurb: string; skills: SkillView[] };

// Brand colours that are near-black would vanish on the dark background; fall back to paper.
function displayColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.3 ? "#eeebe1" : hex;
}

function Glyph({ icon, active, size = 26 }: { icon: IconData; active: boolean; size?: number }) {
  const color = active ? displayColor(icon.hex) : "currentColor";
  if (icon.kind === "mono") {
    return (
      <span
        className="grid place-items-center rounded-md font-mono font-semibold"
        style={{
          width: size + 4,
          height: size + 4,
          fontSize: size * 0.42,
          color: active ? "#0c0d0a" : color,
          background: active ? icon.hex : "transparent",
          border: active ? "none" : "1.5px solid currentColor",
        }}
        aria-hidden
      >
        {icon.text}
      </span>
    );
  }
  return (
    <svg viewBox={icon.viewBox} width={size} height={size} fill={color} aria-hidden>
      <path d={icon.d} />
    </svg>
  );
}

export default function SkillsOrbit({ categories }: { categories: CategoryView[] }) {
  const [cat, setCat] = useState(0);
  const [sel, setSel] = useState(0);
  const baseId = useId();
  const category = categories[cat];
  const skill = category.skills[Math.min(sel, category.skills.length - 1)];

  const choose = (i: number) => {
    setCat(i);
    setSel(0);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = categories.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = cat === last ? 0 : cat + 1;
    if (e.key === "ArrowLeft") next = cat === 0 ? last : cat - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    choose(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  const count = category.skills.length;
  const radius = count > 5 ? 41 : 37;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {categories.map((c, i) => (
            <button
              key={c.id}
              id={`${baseId}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === cat}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === cat ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={onTabKey}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                i === cat
                  ? "border-accent bg-accent text-ink"
                  : "border-line-strong text-muted hover:border-paper/40 hover:text-paper"
              }`}
            >
              {c.label}
              <span className={`ml-2 font-mono text-xs ${i === cat ? "text-ink/70" : "text-faint"}`}>
                {c.skills.length}
              </span>
            </button>
          ))}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${cat}`}
          className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
        >
          {/* Orbit */}
          <div className="orbit relative mx-auto aspect-square w-full max-w-[460px] overflow-clip">
            <div aria-hidden className="absolute inset-[9%] rounded-full border border-line" />
            <div aria-hidden className="absolute inset-[24%] rounded-full border border-dashed border-line" />
            <div aria-hidden className="absolute inset-[38%] rounded-full bg-accent/5 blur-2xl" />

            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="font-display text-xl font-bold">{category.label}</p>
                <p className="mt-1 text-sm text-muted">{category.blurb}</p>
              </div>
            </div>

            <ul key={category.id} className="orbit-ring absolute inset-0" aria-label={`${category.label} tools`}>
              {category.skills.map((s, i) => {
                const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
                const left = 50 + radius * Math.cos(angle);
                const top = 50 + radius * Math.sin(angle);
                const active = s.name === skill.name;
                return (
                  <li
                    key={s.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <div className="orbit-upright">
                      <m.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05, type: "spring", stiffness: 260, damping: 20 }}
                        onClick={() => setSel(i)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setSel(i)}
                        onFocus={() => setSel(i)}
                        aria-pressed={active}
                        aria-label={s.name}
                        className={`grid h-14 w-14 place-items-center rounded-2xl border bg-ink-2 transition-[border-color,color,box-shadow] duration-200 sm:h-16 sm:w-16 ${
                          active
                            ? "border-accent text-paper shadow-[0_0_0_6px_rgba(118,185,0,0.12)]"
                            : "border-line-strong text-paper/70 hover:text-paper"
                        }`}
                      >
                        <Glyph icon={s.icon} active={active} />
                      </m.button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Detail */}
          <div className="min-h-[16rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <m.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="rounded-3xl border border-line bg-ink-2 p-6 md:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line-strong bg-ink">
                    <Glyph icon={skill.icon} active size={30} />
                  </span>
                  <div>
                    <p className="label">Where I used it</p>
                    <h3 className="mt-1 text-2xl font-bold">{skill.name}</h3>
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  {skill.used.map((u) => (
                    <li key={u} className="flex gap-3 leading-relaxed text-paper/85">
                      <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </m.div>
            </AnimatePresence>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`All ${category.label} tools`}>
              {category.skills.map((s, i) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => setSel(i)}
                    aria-pressed={s.name === skill.name}
                    className={`chip cursor-pointer transition-colors ${
                      s.name === skill.name ? "border-accent text-accent" : "hover:border-paper/40"
                    }`}
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
