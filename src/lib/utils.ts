export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function formatDate(value?: string | null, style: "long" | "short" | "month" = "long") {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const opts: Intl.DateTimeFormatOptions =
    style === "month"
      ? { month: "short", year: "numeric" }
      : { month: style === "long" ? "long" : "short", day: "numeric", year: "numeric" };
  return d.toLocaleDateString("en-IN", { ...opts, timeZone: "Asia/Kolkata" });
}

export function yearOf(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : String(d.getFullYear());
}

export function splitList(value?: string | null) {
  return (value || "").split(",").map((s) => s.trim()).filter(Boolean);
}

export function stripHtml(value?: string | null) {
  return (value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export function truncate(value: string, max = 158) {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/** Resolves a stored thumbnail (Cloudinary URL, absolute path, or bare filename) to a usable src. */
export function resolveImage(src?: string | null) {
  if (!src) return null;
  if (src.startsWith("http") || src.startsWith("/")) return src;
  return `/assets/projects/${src}`;
}
