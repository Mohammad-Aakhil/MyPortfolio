import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/site";
import { buildPipeline, STAGES } from "@/lib/pipeline";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const dir = join(process.cwd(), "src/app/fonts");
  const [display, mono, sans] = await Promise.all([
    readFile(join(dir, "BricolageGrotesque-Bold.ttf")),
    readFile(join(dir, "IBMPlexMono-Medium.ttf")),
    readFile(join(dir, "InstrumentSans-Regular.ttf")),
  ]);

  // Same pipeline as the hero, drawn as dots in the right half of the card.
  const { nodes } = buildPipeline();
  const dots = nodes.map((n) => {
    const kind = STAGES[n.stage].kind;
    return {
      left: 700 + (n.x + 6) * 38,
      top: 315 - n.y * 52,
      r: kind === "model" ? 18 : kind === "out" ? 15 : 11,
      color: kind === "data" ? "#76b900" : kind === "model" ? "#7cc4ff" : "#eeebe1",
    };
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0c0d0a",
          color: "#eeebe1",
          padding: "64px 72px",
          fontFamily: "Instrument Sans",
        }}
      >
        {dots.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.left - d.r / 2,
              top: d.top - d.r / 2,
              width: d.r,
              height: d.r,
              borderRadius: 999,
              background: d.color,
              opacity: 0.9,
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720 }}>
          <div style={{ display: "flex", fontFamily: "Plex Mono", fontSize: 22, color: "#aaa694", letterSpacing: 2 }}>
            HYDERABAD · PYTHON · FASTAPI · AWS BEDROCK
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Bricolage", fontSize: 92, lineHeight: 1, letterSpacing: -2 }}>{profile.name}</div>
            <div style={{ fontFamily: "Bricolage", fontSize: 46, color: "#76b900", marginTop: 14 }}>
              {profile.headline}
            </div>
            <div style={{ fontSize: 28, color: "#aaa694", marginTop: 26, lineHeight: 1.35 }}>{profile.tagline}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, weight: 700, style: "normal" },
        { name: "Plex Mono", data: mono, weight: 500, style: "normal" },
        { name: "Instrument Sans", data: sans, weight: 400, style: "normal" },
      ],
    },
  );
}
