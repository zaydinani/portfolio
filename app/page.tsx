import Link from "next/link";
import { ArticleCard, BookCard, IssueCard, ProductCard, ProjectCard } from "@/components/cards";
import { FadeIn } from "@/components/fade-in";
import { HelpSection } from "@/components/help-section";
import { HeroPhoto } from "@/components/hero-photo";
import { RotatingWord } from "@/components/rotating-word";
import {
  ContactCta,
  NewsletterBand,
  SectionHeading,
} from "@/components/sections";
import { QuasartButton } from "@/components/quasart-link";
import { Stats } from "@/components/stats";
import { Button, Container, Label } from "@/components/ui";
import { getAllProducts } from "@/lib/products";
import { workProjects } from "@/lib/projects";
import { getSummaries } from "@/lib/content";

const heroWords = [
  "digital products",
  "mobile apps",
  "web apps",
  "SaaS tools",
  "dashboards",
  "online stores",
];

export default function Home() {
  const posts = getSummaries("blog");
  const books = getSummaries("books");
  const issues = getSummaries("newsletter");
  const products = getAllProducts().slice(0, 3);
  return (
    <>
      {/* 1. Hero: fills the screen below the nav; the photo stands on the line at the bottom */}
      <section className="border-b border-border">
      <Container className="pt-4 md:pt-6">
        <div className="grid gap-10 md:min-h-[calc(100svh-75px-1.5rem)] md:grid-cols-[1.15fr_1fr] md:gap-8">
          <FadeIn className="self-center py-6 md:-translate-y-[10%] md:py-16">
            <Label>Zayd Inani · Co-founder of Quasart</Label>
            <h1 className="mt-6 text-[2rem] font-semibold leading-[1.15] tracking-tight sm:text-[2.6rem] lg:text-[3.25rem]">
              <span className="block">I build</span>
              <RotatingWord words={heroWords} />
              <span className="block">
                that help{" "}
                <span className="relative inline-block whitespace-nowrap text-accent">
                  businesses grow.
                  <svg
                    viewBox="0 0 300 20"
                    preserveAspectRatio="none"
                    className="scratch absolute -bottom-2 left-0 h-3.5 w-full"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path pathLength="1" d="M3 11C70 4 150 15 297 5" />
                    <path pathLength="1" d="M26 17C110 11 200 18 282 12" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted md:text-xl">
              Websites, apps, and tools for owners who want more customers and
              less busywork.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/showcase">View Showcase</Button>
              <Button href="/contact" variant="ghost">
                Contact
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="self-end">
            <HeroPhoto />
          </FadeIn>
        </div>
      </Container>
      </section>

      {/* 2. About (short; the full story is on /about) */}
      <Container className="py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <FadeIn>
            <Label>About</Label>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
              Hi, I&apos;m Zayd.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-fg/85 md:text-xl">
              <p>
                I&apos;m the co-founder of Quasart, a digital studio that builds
                websites, apps, and software for businesses that want to grow.
              </p>
              <p>
                We work with founders, real estate agents, restaurant owners,
                and growing companies. Every project starts with one question:
                what will this do for the business?
              </p>
            </div>
            <Link href="/about" className="group mt-8 inline-flex items-center gap-2 font-medium">
              <span className="link-slide">More about me</span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </FadeIn>
        </div>
      </Container>

      {/* Numbers */}
      <Stats />

      {/* 3. Writings: latest articles */}
      <Container className="py-20">
        <SectionHeading
          label="Blog"
          title="Latest articles"
          text="Short, practical pieces on websites, products, and what actually brings in customers."
          href="/writings/blog"
          linkText="All articles"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.1}>
              <ArticleCard post={p} />
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* Writings: book reviews, one row (as many as fit the screen, no wrapping or scrolling) */}
      <Container className="py-20">
        <SectionHeading
          label="Book reviews"
          title="My latest reads"
          text="Books that shaped how I build and run a business, with an honest rating."
          href="/writings/books"
          linkText="All book reviews"
        />
        <div className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:grid-cols-4">
          {books.slice(0, 4).map((b, i) => (
            <FadeIn key={b.slug} delay={i * 0.08} className={i >= 3 ? "hidden md:block" : i >= 2 ? "hidden sm:block" : ""}>
              <BookCard book={b} />
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* Writings: latest newsletter issues */}
      <Container className="py-20">
        <SectionHeading
          label="Newsletter"
          title="Recent issues"
          href="/writings/newsletter"
          linkText="All issues"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {issues.slice(0, 3).map((issue, i) => (
            <FadeIn key={issue.slug} delay={i * 0.1}>
              <IssueCard issue={issue} />
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* 4. What I'm building */}
      <Container className="py-20">
        <SectionHeading
          label="Products"
          title="What I'm building"
          text="Small products of my own, built in the open."
          href="/products"
          linkText="See all products"
        />
        <div className={`grid gap-6 md:grid-cols-2 ${products.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {products.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.1}>
              <ProductCard product={p} />
            </FadeIn>
          ))}
        </div>
        <Link href="/products" className="mt-8 inline-block text-sm text-muted hover:text-fg sm:hidden">
          <span className="link-slide">See all products</span> →
        </Link>
      </Container>

      {/* 5. Services / how I can help */}
      <HelpSection
        footer={
          <QuasartButton placement="home-services" variant="accent">
            Work with Quasart
          </QuasartButton>
        }
      />

      {/* 6. Selected work */}
      <Container className="py-20">
        <SectionHeading
          label="Selected work"
          title="Recent projects"
          href="/work"
          linkText="View all work"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workProjects.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.1}>
              <ProjectCard project={p} />
            </FadeIn>
          ))}
        </div>
        <FadeIn className="mt-10">
          <QuasartButton placement="home-work" variant="ghost">
            See all work at Quasart
          </QuasartButton>
        </FadeIn>
      </Container>

      {/* 7. Newsletter signup */}
      <div className="mt-12">
        <NewsletterBand />
      </div>

      {/* 8. Final CTA */}
      <ContactCta />
    </>
  );
}
