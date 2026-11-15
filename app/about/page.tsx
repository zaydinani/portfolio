import type { Metadata } from "next";
import Link from "next/link";
import about from "@/data/about.json";
import { FadeIn } from "@/components/fade-in";
import { Interests } from "@/components/interests";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { NowSection } from "@/components/NowSection";
import { PhotoStack, type StackPhoto } from "@/components/PhotoStack";
import { QuasartLink } from "@/components/quasart-link";
import { Container, Label } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Zayd Inani: how I learned to build while studying, what I'm working on now, and what I do away from the desk.",
  openGraph: {
    title: "About Zayd Inani",
    description: "How I learned to build while studying, what I'm working on now, and what I do away from the desk.",
  },
};

// All of this content is placeholder (see the _todo note in data/about.json).
const { intro, interests, photos } = about as {
  intro: string[];
  interests: string;
  photos: Record<"intro" | "games" | "movies" | "books", StackPhoto[]>;
};

const stacks = [
  { title: "Games", photos: photos.games },
  { title: "Movies", photos: photos.movies },
  { title: "Books", photos: photos.books },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. Intro: text left, photos right (photos below on mobile) */}
      <Container className="pt-12 md:pt-16">
        <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <FadeIn>
            <Label>About</Label>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Hi, I&apos;m Zayd.</h1>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-fg/85">
              {intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PhotoStack photos={photos.intro} size="lg" label="Photos of me" />
          </FadeIn>
        </div>
      </Container>

      {/* 2. Learning journey */}
      <Container narrow className="pt-28">
        <FadeIn>
          <Label>Learning journey</Label>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Studying and building, side by side</h2>
          <p className="mt-3 max-w-xl text-muted">
            I started teaching myself to build while I was still in school. Both paths ran in parallel for years.
          </p>
        </FadeIn>
        <div className="mt-12">
          <JourneyTimeline />
        </div>
      </Container>

      {/* 3. Interests */}
      <Container className="pt-24">
        <div className="max-w-3xl">
          <FadeIn>
            <Label>Interests</Label>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Away from the desk</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/85">{interests}</p>
            <div className="mt-8">
              <Interests />
            </div>
          </FadeIn>
        </div>
        <div className="mt-14 grid gap-14 sm:grid-cols-2 lg:grid-cols-3">
          {stacks.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.14em] text-muted">{s.title}</p>
              <PhotoStack photos={s.photos} size="sm" label={s.title} />
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* 4. Now */}
      <Container narrow className="pt-24">
        <FadeIn>
          <NowSection />
        </FadeIn>
      </Container>

      {/* 5. Closing */}
      <Container narrow className="pt-20">
        <FadeIn className="border-t border-border pt-10">
          <p className="text-xl leading-relaxed">
            Want to talk about a project, a book, or anything else?{" "}
            <Link href="/contact" className="group font-medium">
              <span className="link-slide">Get in touch</span> →
            </Link>
          </p>
          <p className="mt-3 text-muted">
            For business and website projects, visit{" "}
            <QuasartLink placement="about-page" className="group text-fg">
              <span className="link-slide">quasart.studio</span> <span aria-hidden>↗</span>
            </QuasartLink>
            .
          </p>
        </FadeIn>
      </Container>
    </>
  );
}
