import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Writing | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "Writing", title: "Notes on full-stack, AI and SEO." });
}
