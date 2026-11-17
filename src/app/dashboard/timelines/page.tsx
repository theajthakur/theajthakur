"use client";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { DeleteButton, Empty, Field, Modal, PageTitle, Spinner, api } from "@/components/admin/ui";
import { timelineIcons } from "@/components/site/TimelineList";
import { TIMELINE_ICONS, type Timeline, type TimelineIcon } from "@/lib/data/types";
import { formatDate } from "@/lib/utils";

const empty: Timeline = { title: "", heading: "", description: "", icon: "Globe", sort_date: new Date().toISOString().slice(0, 10) };

export default function TimelinesAdmin() {
  const [items, setItems] = useState<Timeline[] | null>(null);
  const [editing, setEditing] = useState<Timeline | null>(null);
  const [saving, setSaving] = useState(false);
  const load = () => api<Timeline[]>("/api/timelines").then(setItems).catch((e) => toast.error(e.message));
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await api(editing.id ? `/api/timelines/${editing.id}` : "/api/timelines", { method: editing.id ? "PUT" : "POST", body: JSON.stringify(editing) });
      toast.success(editing.id ? "Milestone saved." : "Milestone added.");
      setEditing(null); load();
    } catch (err) { toast.error((err as Error).message); }
    finally { setSaving(false); }
  }
  async function remove(id: string) {
    try { await api(`/api/timelines/${id}`, { method: "DELETE" }); setItems((x) => x!.filter((t) => t.id !== id)); toast.success("Milestone deleted."); }
    catch (e) { toast.error((e as Error).message); }
  }
  const set = (k: keyof Timeline) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setEditing((t) => ({ ...t!, [k]: e.target.value }));

  if (!items) return <Spinner />;
  return (
    <>
      <PageTitle title="Timeline" intro="Shown on the homepage, About and Résumé, newest first." actions={<button type="button" className="btn btn-solid !min-h-10" onClick={() => setEditing({ ...empty })}>Add milestone</button>} />
      {!items.length ? <Empty title="No milestones yet" action={<button className="btn btn-solid" onClick={() => setEditing({ ...empty })}>Add the first one</button>} /> : (
        <ul className="divide-y divide-rule rounded-2xl border border-rule bg-surface">
          {items.map((t) => {
            const Icon = timelineIcons[(t.icon as TimelineIcon) || "Globe"] || timelineIcons.Globe;
            return (
              <li key={t.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-rule-strong text-teal"><Icon size={18} /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t.heading}</p>
                  <p className="note text-sm">{t.title} · {formatDate(t.sort_date, "month")}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" className="btn btn-line !min-h-9 !py-1.5 !px-3.5 text-sm" onClick={() => setEditing(t)}>Edit</button>
                  <DeleteButton onConfirm={() => remove(t.id!)} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Modal open={!!editing} onClose={() => !saving && setEditing(null)} title={editing?.id ? "Edit milestone" : "Add milestone"}>
        {editing && (
          <form onSubmit={save} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Label" htmlFor="t-title" hint="Short tag such as 2026 or Jan 2026"><input id="t-title" className="field" value={editing.title} onChange={set("title")} required /></Field>
              <Field label="Date" htmlFor="t-date" hint="Controls the order"><input id="t-date" type="date" className="field" value={editing.sort_date?.slice(0, 10)} onChange={set("sort_date")} required /></Field>
            </div>
            <Field label="Heading" htmlFor="t-head"><input id="t-head" className="field" value={editing.heading} onChange={set("heading")} required /></Field>
            <Field label="Description" htmlFor="t-desc" hint="Simple HTML like <a> and <strong> is allowed."><textarea id="t-desc" className="field" value={editing.description || ""} onChange={set("description")} /></Field>
            <div>
              <p className="label">Icon</p>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Icon">
                {TIMELINE_ICONS.map((name) => {
                  const Icon = timelineIcons[name];
                  const on = editing.icon === name;
                  return (
                    <button key={name} type="button" role="radio" aria-checked={on} aria-label={name} title={name} onClick={() => setEditing((t) => ({ ...t!, icon: name }))}
                      className={`grid size-11 place-items-center rounded-xl border ${on ? "bg-ink text-paper border-ink" : "border-rule-strong text-pencil hover:text-ink"}`}><Icon size={18} /></button>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" className="btn btn-line" onClick={() => setEditing(null)} disabled={saving}>Cancel</button>
              <button type="submit" className="btn btn-solid" disabled={saving}>{saving && <Loader2 size={16} className="animate-spin" />}{editing.id ? "Save milestone" : "Add milestone"}</button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
