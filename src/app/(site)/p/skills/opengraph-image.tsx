import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Stack | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "Stack", title: "The tools I build with, mapped." });
}
