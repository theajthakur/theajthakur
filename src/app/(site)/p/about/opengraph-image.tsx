import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "About | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "About", title: "Full-stack developer and AI automation engineer." });
}
