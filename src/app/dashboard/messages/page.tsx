"use client";
import { useEffect, useMemo, useState } from "react";
import { Copy, Mail, Phone, Search } from "lucide-react";
import { toast } from "sonner";
import { DeleteButton, Empty, PageTitle, Spinner, api } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import type { Message } from "@/lib/data/types";
import { formatDate } from "@/lib/utils";

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [q, setQ] = useState("");
  useEffect(() => { api<Message[]>("/api/messages").then(setMessages).catch((e) => toast.error(e.message)); }, []);
  const shown = useMemo(() => {
    const s = q.toLowerCase();
    return (messages || []).filter((m) => !s || [m.name, m.email, m.mobile, m.message].some((v) => v?.toLowerCase().includes(s)));
  }, [messages, q]);

  async function remove(id: string) {
    try { await api(`/api/messages/${id}`, { method: "DELETE" }); setMessages((m) => m!.filter((x) => x.id !== id)); toast.success("Message deleted."); }
    catch (e) { toast.error((e as Error).message); }
  }
  function copy(text: string) { navigator.clipboard.writeText(text).then(() => toast.success("Copied.")); }
  function exportCsv() {
    const rows = [["Name", "Email", "Mobile", "Message", "Received"], ...shown.map((m) => [m.name, m.email, m.mobile || "", m.message, m.created_at])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `messages-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  if (!messages) return <Spinner />;
  return (
    <>
      <PageTitle title="Messages" intro={`${messages.length} enquiries from the contact form.`}
        actions={messages.length > 0 && <button type="button" className="btn btn-line !min-h-10" onClick={exportCsv}>Export CSV</button>} />
      {messages.length > 0 && (
        <div className="relative mb-6 max-w-md">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pencil" aria-hidden />
          <input className="field !pl-10" placeholder="Search name, email, phone or message" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search messages" />
        </div>
      )}
      {!messages.length ? <Empty title="No messages yet" text="Submissions from the contact form will appear here." /> :
        !shown.length ? <Empty title={`No messages match “${q}”`} action={<button className="btn btn-line" onClick={() => setQ("")}>Clear search</button>} /> : (
        <ul className="space-y-4">
          {shown.map((m) => (
            <li key={m.id} className="rounded-2xl border border-rule bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-lg">{m.name}</p>
                  <p className="note text-sm">{formatDate(m.created_at)} at {new Date(m.created_at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</p>
                </div>
                <DeleteButton onConfirm={() => remove(m.id)} />
              </div>
              <p className="mt-4 whitespace-pre-wrap leading-relaxed">{m.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`} className="chip"><Mail size={14} className="mr-1.5" />{m.email}</a>
                <button type="button" className="chip" onClick={() => copy(m.email)} aria-label="Copy email"><Copy size={14} /></button>
                {m.mobile && <a href={`tel:+91${m.mobile}`} className="chip"><Phone size={14} className="mr-1.5" />{m.mobile}</a>}
                {m.mobile && <a href={`https://wa.me/91${m.mobile}`} target="_blank" rel="noopener" className="chip"><WhatsAppIcon size={14} className="mr-1.5" />WhatsApp</a>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
