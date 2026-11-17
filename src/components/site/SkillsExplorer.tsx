"use client";
import { useMemo, useState } from "react";
import { categoryText, levelText, skillCategories, skills, type Skill, type SkillCategory } from "@/lib/skills";
import { LevelMarks } from "./LevelMarks";

const W = 1000, H = 820, CX = 500, CY = 410, RC = 215, RS = 135;

type Node = Skill & { x: number; y: number };

function layout() {
  const cats = skillCategories.map((c, i) => {
    const t = (i * 2 * Math.PI) / skillCategories.length - Math.PI / 2;
    return { name: c, t, x: CX + RC * Math.cos(t), y: CY + RC * Math.sin(t) };
  });
  const nodes: Node[] = [];
  cats.forEach((c) => {
    const list = skills.filter((s) => s.category === c.name);
    const span = (Math.min(120, (list.length - 1) * 24) * Math.PI) / 180;
    list.forEach((s, j) => {
      const a = c.t - span / 2 + (list.length > 1 ? (j * span) / (list.length - 1) : 0);
      nodes.push({ ...s, x: c.x + RS * Math.cos(a), y: c.y + RS * Math.sin(a) });
    });
  });
  return { cats, nodes };
}

export function SkillsExplorer() {
  const [filter, setFilter] = useState<SkillCategory | "All">("All");
  const [view, setView] = useState<"map" | "list">("map");
  const [focus, setFocus] = useState<Skill | null>(null);
  const [hoverCat, setHoverCat] = useState<SkillCategory | null>(null);
  const { cats, nodes } = useMemo(layout, []);

  const activeCat = focus?.category || hoverCat || (filter === "All" ? null : filter);
  const dim = (c: SkillCategory) => activeCat !== null && activeCat !== c;
  const shown = filter === "All" ? skills : skills.filter((s) => s.category === filter);

  return (
    <div className="wrap pb-20">
      <div className="flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between border-y border-rule py-4">
        <div className="rail"><div className="flex gap-2">
          {(["All", ...skillCategories] as const).map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => { setFilter(c); setFocus(null); }}>{c}</button>
          ))}
        </div></div>
        <div className="hidden md:flex rounded-full border border-rule-strong p-1" role="group" aria-label="View">
          {(["map", "list"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${view === v ? "bg-ink text-paper" : "text-pencil hover:text-ink"}`}>
              {v === "map" ? "Map" : "List"}
            </button>
          ))}
        </div>
      </div>

      <div className={view === "map" ? "hidden md:grid grid-cols-[minmax(0,1fr)_18rem] gap-8 mt-8" : "hidden"}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="group" aria-label="Map of skills grouped by category">
          {cats.map((c) => (
            <line key={c.name} x1={CX} y1={CY} x2={c.x} y2={c.y} stroke="var(--rule-strong)" strokeWidth={activeCat === c.name ? 2.5 : 1.25}
              opacity={dim(c.name) ? 0.25 : 1} style={{ stroke: activeCat === c.name ? "var(--teal)" : undefined }} />
          ))}
          {nodes.map((n) => {
            const c = cats.find((k) => k.name === n.category)!;
            return <line key={"l" + n.name} x1={c.x} y1={c.y} x2={n.x} y2={n.y} stroke="var(--rule-strong)" strokeDasharray="3 4" opacity={dim(n.category) ? 0.15 : 0.9} />;
          })}
          <circle cx={CX} cy={CY} r={58} fill="var(--ink)" />
          <text x={CX} y={CY + 6} textAnchor="middle" fill="var(--paper)" style={{ font: "700 17px var(--font-display)" }}>Stack</text>
          {cats.map((c) => {
            const w = c.name.length * 9.2 + 34;
            return (
              <g key={c.name} opacity={dim(c.name) ? 0.35 : 1} onMouseEnter={() => setHoverCat(c.name)} onMouseLeave={() => setHoverCat(null)}
                onClick={() => setFilter(filter === c.name ? "All" : c.name)} style={{ cursor: "pointer" }}>
                <rect x={c.x - w / 2} y={c.y - 19} width={w} height={38} rx={19} fill={activeCat === c.name ? "var(--ink)" : "var(--surface)"} stroke="var(--ink)" strokeWidth={1.5} />
                <text x={c.x} y={c.y + 5.5} textAnchor="middle" fill={activeCat === c.name ? "var(--paper)" : "var(--ink)"} style={{ font: "600 15px var(--font-sans)" }}>{c.name}</text>
              </g>
            );
          })}
          {nodes.map((n) => {
            const Icon = n.icon;
            const on = focus?.name === n.name;
            return (
              <g key={n.name} tabIndex={0} role="button" aria-label={`${n.name}, ${levelText[n.level]}`}
                onMouseEnter={() => setFocus(n)} onFocus={() => setFocus(n)} onMouseLeave={() => setFocus(null)} onBlur={() => setFocus(null)}
                opacity={dim(n.category) ? 0.25 : 1} style={{ cursor: "default", outline: "none" }}>
                <circle cx={n.x} cy={n.y} r={on ? 30 : 26} fill="var(--surface)" stroke={on ? "var(--teal)" : "var(--rule-strong)"} strokeWidth={on ? 3 : 1.25 + n.level * 0.35} />
                <Icon x={n.x - 14} y={n.y - 14} width={28} height={28} size={28} className={n.mono ? "mono-icon" : undefined} />
              </g>
            );
          })}
        </svg>
        <aside aria-live="polite" className="self-start sticky top-28 border-l border-rule pl-6 min-h-48">
          {focus ? (
            <>
              <p className="note text-sm">{focus.category}</p>
              <h2 className="h-section !text-[1.9rem] mt-1">{focus.name}</h2>
              <p className="mt-3 flex items-center gap-2.5"><LevelMarks level={focus.level} /> <span className="font-semibold">{levelText[focus.level]}</span></p>
              <p className="mt-4 text-pencil">{focus.description}</p>
            </>
          ) : activeCat ? (
            <>
              <h2 className="h-section !text-[1.9rem]">{activeCat}</h2>
              <p className="mt-3 text-pencil">{categoryText[activeCat]}</p>
            </>
          ) : (
            <p className="text-pencil">Hover over or tab to a tool to see how deeply I know it. Select a category to focus the map.</p>
          )}
        </aside>
      </div>

      <div className={view === "list" ? "mt-8" : "md:hidden mt-8"}>
        {skillCategories.filter((c) => filter === "All" || c === filter).map((cat) => (
          <section key={cat} className="grid md:grid-cols-[14rem_1fr] gap-x-8 gap-y-3 border-b border-rule py-8 first:pt-0">
            <div>
              <h2 className="text-[1.3rem] font-semibold">{cat}</h2>
              <p className="note mt-1 text-[0.9rem]">{categoryText[cat]}</p>
            </div>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
              {shown.filter((s) => s.category === cat).map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.name} className="flex gap-3.5">
                    <Icon size={30} width={30} height={30} className={`shrink-0 mt-0.5 ${s.mono ? "mono-icon" : ""}`} />
                    <div>
                      <p className="font-semibold flex items-center gap-2.5">{s.name} <LevelMarks level={s.level} /></p>
                      <p className="note text-[0.9rem] mt-0.5">{s.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
