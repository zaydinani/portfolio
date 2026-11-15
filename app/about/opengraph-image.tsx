import { ogImage, ogSize } from "@/lib/og";

export const alt = "About Zayd Inani";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ label: "About", title: "Zayd Inani: building websites, apps and products", meta: "Studying and building, side by side" });
}
