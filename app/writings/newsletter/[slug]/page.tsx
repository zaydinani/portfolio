import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsletterForm } from "@/components/forms";
import { BackLink, Container } from "@/components/ui";
import { formatDate, getAllPosts, getPostBySlug, issueLabel } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";

export function generateStaticParams() {
  return getAllPosts("newsletter").map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writings/newsletter/[slug]">): Promise<Metadata> {
  const issue = getPostBySlug("newsletter", (await params).slug);
  if (!issue) return {};
  const title = `${issueLabel(issue.issueNumber)} ${issue.title}`;
  // The OG image comes from ./opengraph-image.tsx
  return {
    title,
    description: issue.excerpt,
    openGraph: { type: "article", title, description: issue.excerpt, publishedTime: issue.date },
  };
}

export default async function IssuePage({ params }: PageProps<"/writings/newsletter/[slug]">) {
  const issue = getPostBySlug("newsletter", (await params).slug);
  if (!issue) notFound();
  const content = await renderMdx(issue.body);

  return (
    <Container narrow className="pt-10 md:pt-14">
      <BackLink href="/writings/newsletter">All issues</BackLink>
      <article className="mt-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
          Issue {issueLabel(issue.issueNumber)}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{issue.title}</h1>
        <p className="mt-4 font-mono text-xs text-muted">
          {formatDate(issue.date)} · {issue.readTime} min read
        </p>
        <div className="mdx mt-10">{content}</div>

        <div className="mt-16 rounded-xl bg-subtle p-8">
          <p className="font-semibold">Get the next issue in your inbox.</p>
          <div className="mt-4"><NewsletterForm /></div>
        </div>
      </article>
    </Container>
  );
}
