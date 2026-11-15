import { getAllProducts, getProductBySlug } from "@/lib/products";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "A product by Zayd Inani";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProductBySlug((await params).slug);
  return ogImage({
    label: product ? `Product · ${product.status}` : "Product",
    title: product?.name ?? "Product",
    meta: product?.platform,
  });
}
