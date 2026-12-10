import { ogImage, ogSize } from "@/lib/og";

export const alt = "How Zayd Inani works";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ label: "How I work", title: "No surprises. Just a clear process.", meta: "Process · What to expect · Tools" });
}
