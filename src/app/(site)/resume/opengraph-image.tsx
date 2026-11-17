import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Résumé | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "Résumé", title: "Full-stack web & AI automation developer." });
}
