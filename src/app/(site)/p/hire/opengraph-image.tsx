import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Hire me | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "Hire me", title: "Web apps, backends and AI automation." });
}
