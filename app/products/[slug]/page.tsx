import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/fade-in";
import { NewsletterForm } from "@/components/forms";
import { Gallery } from "@/components/gallery";
import { ProductTags } from "@/components/product-tags";
import { BackLink, Container, Label, buttonClass } from "@/components/ui";
import { getPostBySlug } from "@/lib/content";
import { getAllProducts, getProductBySlug, type Product } from "@/lib/products";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  // The OG image comes from ./opengraph-image.tsx
  return {
    title: product.name,
    description: product.tagline,
    openGraph: { title: product.name, description: product.tagline },
  };
}

type Action = { label: string; href: string; external: boolean };

/** The header button(s), picked from whatever links the product has. Never empty or broken. */
function primaryActions(p: Product): Action[] {
  const { liveUrl, appStoreUrl, playStoreUrl, repoUrl } = p.links;
  if (liveUrl) return [{ label: "Open app", href: liveUrl, external: true }];
  if (p.platform === "Mobile app" && (appStoreUrl || playStoreUrl)) {
    const stores: Action[] = [];
    if (appStoreUrl) stores.push({ label: "Download on the App Store", href: appStoreUrl, external: true });
    if (playStoreUrl) stores.push({ label: "Get it on Google Play", href: playStoreUrl, external: true });
    return stores;
  }
  if (repoUrl) return [{ label: "View on GitHub", href: repoUrl, external: true }];
  return [{ label: "Get updates", href: "#updates", external: false }];
}

function ActionLink({ action, variant }: { action: Action; variant: "primary" | "ghost" }) {
  return (
    <a
      href={action.href}
      className={buttonClass(variant)}
      {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {action.label}
      {action.external && <span aria-hidden>↗</span>}
    </a>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <FadeIn>
      <Label>{label}</Label>
      <div className="mt-4">{children}</div>
    </FadeIn>
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  const actions = primaryActions(product);
  const { liveUrl, repoUrl, appStoreUrl, playStoreUrl } = product.links;
  const related = product.relatedPosts.map((slug) => getPostBySlug("blog", slug)).filter((p) => p !== undefined);
  const links: { label: string; href: string }[] = [
    liveUrl && { label: "Open the app", href: liveUrl },
    repoUrl && { label: "Source code on GitHub", href: repoUrl },
    appStoreUrl && { label: "App Store", href: appStoreUrl },
    playStoreUrl && { label: "Google Play", href: playStoreUrl },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  return (
    <Container narrow className="pt-10 md:pt-14">
      <BackLink href="/products">Back to Products</BackLink>

      {/* 1. Header */}
      <FadeIn className="mt-10">
        <ProductTags status={product.status} platform={product.platform} />
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{product.name}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{product.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {actions.map((a, i) => (
            <ActionLink key={a.href} action={a} variant={i === 0 ? "primary" : "ghost"} />
          ))}
        </div>
      </FadeIn>

      <div className="mt-14 space-y-12">
        {/* 2. Preview */}
        {product.screenshots.length > 0 && (
          <Section label="Preview">
            <Gallery
              shots={product.screenshots}
              label={product.name}
              kind={product.platform === "Mobile app" ? "phone" : "desktop"}
            />
          </Section>
        )}

        {/* 3. Why I built it */}
        {product.whyIBuiltIt.length > 0 && (
          <Section label="Why I built it">
            <div className="space-y-4 text-lg leading-relaxed">
              {product.whyIBuiltIt.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Section>
        )}

        {/* 4. What it does */}
        {product.features.length > 0 && (
          <Section label="What it does">
            <ul className="space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex gap-3 text-lg leading-relaxed">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 5. Who it's for */}
        {product.audience && (
          <Section label="Who it's for">
            <p className="text-lg leading-relaxed">{product.audience}</p>
          </Section>
        )}

        {/* 6. Status and roadmap */}
        {product.roadmap.length > 0 && (
          <Section label="Status and roadmap">
            <ul className="space-y-3">
              {product.roadmap.map((item) => (
                <li key={item.label} className="flex items-center gap-3 text-lg">
                  <span
                    aria-hidden
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                      item.done ? "bg-accent text-on-accent" : "ring-1 ring-border-strong"
                    }`}
                  >
                    {item.done && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    )}
                  </span>
                  <span className={item.done ? "text-muted line-through decoration-muted/40" : ""}>{item.label}</span>
                  <span className="sr-only">{item.done ? "(done)" : "(planned)"}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 7. Links */}
        {(links.length > 0 || related.length > 0) && (
          <Section label="Links">
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="group text-lg">
                    <span className="link-slide">{l.label}</span> <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
              {related.map((post) => (
                <li key={post.slug}>
                  <Link href={`/writings/blog/${post.slug}`} className="group text-lg">
                    <span className="mr-2 font-mono text-xs uppercase tracking-wider text-muted">Blog</span>
                    <span className="link-slide">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>

      {/* 8. Updates signup */}
      <FadeIn>
        <div id="updates" className="mt-16 scroll-mt-28 rounded-xl bg-subtle p-8">
          <p className="font-semibold">Get updates on this project.</p>
          <p className="mt-1 text-sm text-muted">I&apos;ll share progress and the launch in the newsletter.</p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </FadeIn>

      {/* 9. Back */}
      <div className="mt-16 border-t border-border pt-8">
        <BackLink href="/products">Back to Products</BackLink>
      </div>
    </Container>
  );
}
