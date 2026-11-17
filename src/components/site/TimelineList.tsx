import { Award, Calendar, Cpu, Github, Globe, MapPin, Rocket, Server, ShoppingCart, Star } from "lucide-react";
import type { Timeline } from "@/lib/data/types";
import { formatDate } from "@/lib/utils";

export const timelineIcons = { Globe, Github, Rocket, Award, MapPin, Calendar, ShoppingCart, Server, Cpu, Star };

/** A dated sequence, so a timeline is the right shape. Description allows simple HTML (written by the admin). */
export function TimelineList({ items }: { items: Timeline[] }) {
  return (
    <ol className="relative">
      {items.map((t, i) => {
        const Icon = timelineIcons[(t.icon as keyof typeof timelineIcons) || "Globe"] || Globe;
        return (
          <li key={t.id || i} className="grid grid-cols-[2.5rem_1fr] sm:grid-cols-[8rem_2.5rem_1fr] gap-x-4 pb-10 last:pb-0">
            <div className="hidden sm:block note tnum pt-1">
              <span className="block text-ink font-semibold">{t.title}</span>
              <time dateTime={t.sort_date}>{formatDate(t.sort_date, "month")}</time>
            </div>
            <div className="relative flex justify-center">
              <span className="relative z-10 grid place-items-center size-10 rounded-full border border-rule-strong bg-paper text-teal">
                <Icon size={18} aria-hidden />
              </span>
              {i < items.length - 1 && <span aria-hidden className="absolute top-10 -bottom-10 w-px bg-rule" />}
            </div>
            <div className="pt-1.5 min-w-0">
              <p className="sm:hidden note tnum mb-1"><span className="text-ink font-semibold">{t.title}</span> <time dateTime={t.sort_date}>{formatDate(t.sort_date, "month")}</time></p>
              <h3 className="text-[1.3rem] font-semibold leading-snug">{t.heading}</h3>
              {t.description && (
                <div className="note mt-2 measure [&_a]:text-teal [&_a]:underline" dangerouslySetInnerHTML={{ __html: t.description }} />
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
