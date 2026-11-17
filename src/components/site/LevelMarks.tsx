import { levelText, type SkillLevel } from "@/lib/skills";

/** Four pencil ticks; filled ticks show proficiency. */
export function LevelMarks({ level }: { level: SkillLevel }) {
  return (
    <span className="inline-flex gap-[3px] align-middle" role="img" aria-label={levelText[level]} title={levelText[level]}>
      {[1, 2, 3, 4].map((n) => (
        <span key={n} className={`h-3 w-[3px] rounded-full ${n <= level ? "bg-ink" : "bg-rule-strong"}`} />
      ))}
    </span>
  );
}
