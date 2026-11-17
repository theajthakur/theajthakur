import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Contact | Vijay Thakur";

export default function Image() {
  return ogCard({ kicker: "Contact", title: "Start a project." });
}
