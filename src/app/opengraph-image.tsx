import { ogCard, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${site.alternateName}, freelance full-stack web developer and AI automation specialist`;

export default function Image() {
  return ogCard({ kicker: "Freelance developer, Greater Noida", title: "Full-stack web & AI automation that ships.", footer: `${site.name} (${site.alternateName})` });
}
