import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { NewsletterBand } from "@/components/sections";
import { Container, Label } from "@/components/ui";
import { formatDate, getAllPosts, issueLabel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "A short letter every two weeks about what I'm building, what I'm learning, and one thing worth your time.",
};

export default function NewsletterPage() {
  const issues = getAllPosts("newsletter");
  return (
    <>
      {/* 1. Signup at the top */}
      <NewsletterBand title="Get the newsletter." />

      {/* 2. Intro */}
      <Container className="pt-20 pb-10">
        <FadeIn>
          <Label>Writings · Newsletter</Label>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Every two weeks: what I&apos;m building, what I&apos;m learning, and one thing worth your time.
            Here are past issues.
          </p>
        </FadeIn>
      </Container>

      {/* 3. Issues list */}
      <Container>
        <ul className="border-t border-border">
          {issues.map((issue, i) => (
            <li key={issue.slug} className="border-b border-border">
              <FadeIn delay={i * 0.06}>
                <Link
                  href={`/writings/newsletter/${issue.slug}`}
                  className="group grid grid-cols-[4rem_1fr] items-baseline gap-4 py-6 transition-all duration-300 hover:bg-surface-hover hover:pl-3 sm:grid-cols-[5rem_1fr_auto]"
                >
                  <span className="font-mono text-sm text-muted">{issueLabel(issue.issueNumber)}</span>
                  <span className="text-lg font-medium tracking-tight">
                    <span className="link-slide">{issue.title}</span>
                  </span>
                  <span className="col-start-2 font-mono text-xs text-muted sm:col-start-auto">{formatDate(issue.date)}</span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
