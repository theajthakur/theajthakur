import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "./site";

export const ogSize = { width: 1200, height: 630 };

let sketch: string | null = null;
let display: Buffer | null = null;
async function sketchData() {
  if (!sketch) {
    const buf = await readFile(path.join(process.cwd(), "src/lib/og-sketch.png"));
    sketch = `data:image/png;base64,${buf.toString("base64")}`;
  }
  return sketch;
}

/** Shared 1200×630 social card: paper, graphite type, the cyan brush, and the sketch portrait. */
export async function ogCard({ kicker, title, footer }: { kicker: string; title: string; footer?: string }) {
  const img = await sketchData();
  display ??= await readFile(path.join(process.cwd(), "src/lib/og-display.ttf"));
  const size = title.length > 60 ? 46 : title.length > 34 ? 56 : 72;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f6f3", color: "#1f2328", position: "relative", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" width={440} height={465} style={{ position: "absolute", right: 40, bottom: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 760, height: "100%" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#00707c", fontWeight: 700 }}>{kicker}</div>
          <div style={{ display: "flex", fontFamily: "Anybody", fontWeight: 800, fontSize: size, lineHeight: 1.0, letterSpacing: -1.5 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#5c636b" }}>{footer || `${site.name} · ${site.shortRole}`}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Anybody", data: display, weight: 800, style: "normal" }] },
  );
}
