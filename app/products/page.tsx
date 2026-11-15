import type { Metadata } from "next";
import { ProductCard } from "@/components/cards";
import { FadeIn } from "@/components/fade-in";
import { Container, PageIntro } from "@/components/ui";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Small products I'm building on my own: what they do, who they're for, and where they're at.",
};

export default function ProductsPage() {
  const products = getAllProducts();
  return (
    <>
      {/* TODO: placeholder intro, replace with your own words */}
      <PageIntro label="Products" title="Things I'm building.">
        Alongside client work, I build a few products of my own. Some are open source, all of them are works in progress.
      </PageIntro>

      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </>
  );
}
