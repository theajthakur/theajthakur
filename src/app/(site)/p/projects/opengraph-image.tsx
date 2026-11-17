import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Projects | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "Projects", title: "Products I designed, built and shipped." });
}
