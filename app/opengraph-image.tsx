import { ogImage, ogSize } from "@/lib/og";

// Default share image for pages without their own.
export const alt = "Zayd Inani";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ label: "Zayd Inani", title: "I build websites, apps and products, and write about it.", meta: "Co-founder of Quasart" });
}
