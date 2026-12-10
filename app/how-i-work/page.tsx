import type { Metadata } from "next";
import type { ReactNode } from "react";
import data from "@/data/how-i-work.json";
import { FadeIn } from "@/components/fade-in";
import { ExpectationCard, MainStack, ProcessSteps, ServiceTools, Toolkit } from "@/components/how-i-work";
import { QuasartLink } from "@/components/quasart-link";
import { Circled } from "@/components/scribble";
import { ContactCta } from "@/components/sections";
import { Button, Container, Label } from "@/components/ui";
import { resolveToolIcons } from "@/lib/tool-icons";

export const metadata: Metadata = {
  title: "How I work",
  description:
    "How a project with Zayd Inani runs, from the first call to launch and beyond: the process, what you can expect, and the tools behind each service.",
  openGraph: {
    title: "How I work · Zayd Inani",
    description: "The process, what you can expect, and the tools behind each service.",
  },
};

// All content lives in data/how-i-work.json (the process is still placeholder, see its _todo note).
// Logos are looked up once here, on the server, so only the ones used reach the browser.
const icons = resolveToolIcons(data.tools);

function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <FadeIn>
      <Label>{label}</Label>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {children && <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{children}</p>}
    </FadeIn>
  );
}

export default function HowIWorkPage() {
  return (
    <>
      {/* 1. Intro */}
      <Container className="pt-12 md:pt-20">
        <FadeIn>
          <Label>How I work</Label>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            No surprises. Just a clear <Circled>process</Circled>.
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg/85">{data.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#process">See the process</Button>
            <Button href="#tools" variant="ghost">
              Jump to the tools
            </Button>
          </div>
        </FadeIn>

        {/* step overview strip */}
        <FadeIn delay={0.2}>
          <ol className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border sm:grid-cols-3 lg:grid-cols-6">
            {data.process.map((s, i) => (
              <li key={s.title} className="group bg-bg p-5 transition-colors duration-300 hover:bg-surface">
                <p className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-accent-text">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-sm font-medium leading-snug">{s.title}</p>
              </li>
            ))}
          </ol>
        </FadeIn>
      </Container>

      {/* 2. Process */}
      <Container className="pt-28">
        <div id="process" className="grid scroll-mt-28 gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Heading label="My process" title="From first call to launch, step by step">
              Every project follows the same simple path, so you always know where we are and what comes next.
            </Heading>
          </div>
          <ProcessSteps />
        </div>
      </Container>

      {/* 3. What you can expect */}
      <Container className="pt-32">
        <Heading label="What you can expect" title="Working with me, in practice" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.expectations.map((e, i) => (
            <FadeIn key={e.title} delay={(i % 3) * 0.08} className="h-full">
              <ExpectationCard {...e} />
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* 4. Main stack */}
      <Container className="pt-32">
        <div id="tools" className="scroll-mt-28">
          <Heading label="My main stack" title="The tools behind most of my projects">
            Fast, modern and proven. These five power the websites, apps and backends I build most often.
          </Heading>
        </div>
        <div className="mt-10">
          <MainStack icons={icons} />
        </div>
      </Container>

      {/* 5. Tools for each service */}
      <Container className="pt-32">
        <Heading label="Tools for each service" title="What I use, and why it matters to you">
          Pick a service to see the tools behind it, in plain words.
        </Heading>
        <FadeIn delay={0.1} className="mt-10">
          <ServiceTools icons={icons} />
        </FadeIn>
      </Container>

      {/* 6. Full toolkit */}
      <Container className="pt-32">
        <Heading label="Full toolkit" title="Everything in one place" />
        <FadeIn delay={0.1} className="mt-10">
          <Toolkit icons={icons} />
        </FadeIn>
      </Container>

      {/* 7. Currently trying */}
      <Container className="pt-32">
        <FadeIn>
          <div className="flex flex-col gap-8 rounded-xl bg-band p-8 text-band-fg md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                <span className="relative flex h-2 w-2">
                  <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative h-2 w-2 rounded-full bg-accent" />
                </span>
                Currently trying
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">Always learning something new</h2>
              <p className="mt-2 max-w-md text-band-fg/65">
                New tools get tested on my own projects first, and only reach client work once they&apos;ve earned it.
              </p>
            </div>
            <ul className="grid gap-3 md:w-[46%]">
              {data.trying.map((t) => (
                <li key={t.name} className="rounded-lg bg-band-fg/[0.06] p-4 ring-1 ring-band-fg/10 transition-colors duration-300 hover:bg-band-fg/10">
                  <p className="font-medium">{t.name}</p>
                  <p className="mt-1 text-sm text-band-fg/65">{t.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
        <FadeIn>
          <p className="mt-10 text-muted">
            Projects run through Quasart, my studio.{" "}
            <QuasartLink placement="how-i-work" className="group text-fg">
              <span className="link-slide">Visit quasart.studio</span> <span aria-hidden>↗</span>
            </QuasartLink>
          </p>
        </FadeIn>
      </Container>

      {/* 8. Closing */}
      <ContactCta title="Like how this sounds? Tell me about your project." subtitle="Let's build it together ✨" />
    </>
  );
}
