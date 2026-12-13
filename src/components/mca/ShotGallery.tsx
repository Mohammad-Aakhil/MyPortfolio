"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/content/mca";

export default function ShotGallery({ shots, name, sizes }: { shots: Shot[]; name: string; sizes: string }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];

  return (
    <div>
      <figure className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 truncate font-mono text-[0.68rem] text-faint">localhost · {name}</span>
        </div>
        <div className="relative aspect-[16/10] bg-white">
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            sizes={sizes}
            className="object-cover object-top"
            loading="lazy"
          />
        </div>
        <figcaption className="sr-only">{shot.alt}</figcaption>
      </figure>

      {shots.length > 1 && (
        <div className="mt-3 flex gap-2" role="group" aria-label={`${name} screenshots`}>
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Show screenshot ${i + 1}: ${s.alt}`}
              className={`relative h-14 w-20 overflow-hidden rounded-lg border bg-white transition-all ${
                i === active ? "border-accent ring-2 ring-accent/30" : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={s.src} alt="" fill sizes="80px" className="object-cover object-top" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
