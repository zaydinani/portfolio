import Link from "next/link";
import { site } from "@/lib/site";
import { NewsletterForm } from "./forms";
import { FadeIn } from "./fade-in";
import { SocialLinks } from "./social";
import { Button, Container, Label } from "./ui";

/** Big, calm "get in touch" panel: headline, button, then email + social links. */
export function ContactCta({
  title = "Have an idea, a question, or just want to say hello?",
  subtitle = "Let's talk ✨",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <Container className="py-24">
      <FadeIn>
        <div className="relative overflow-hidden rounded-[2rem] bg-surface px-7 py-14 ring-1 ring-border-strong md:px-14 md:py-20">
          {/* soft green glow in the corner */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(60% 80% at 90% 110%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)" }}
          />
          <div className="relative">
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{subtitle}</p>
            <Button href="/contact" className="mt-10">Get in touch</Button>

            <div className="mt-14 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
              <div>
                <Label>Connect</Label>
                <a href={`mailto:${site.email}`} className="mt-3 inline-block text-lg">
                  <span className="link-slide">{site.email}</span>
                </a>
              </div>
              <div>
                <Label>Follow</Label>
                <SocialLinks className="mt-3" />
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  );
}

export function NewsletterBand({
  title = "One short email. Every two weeks.",
  text = "Practical notes on building digital products that bring in customers. No fluff.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-band text-band-fg">
      <Container className="flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-md">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Newsletter</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
          <p className="mt-3 text-band-fg/65">{text}</p>
        </div>
        <NewsletterForm />
      </Container>
    </section>
  );
}

export function SectionHeading({
  label,
  title,
  text,
  href,
  linkText,
}: {
  label: string;
  title: string;
  text?: string;
  href?: string;
  linkText?: string;
}) {
  return (
    <FadeIn className="mb-10 flex items-end justify-between gap-8">
      <div>
        <Label>{label}</Label>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h2>
        {text && <p className="mt-3 max-w-xl text-muted">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="group hidden shrink-0 text-sm text-muted transition-colors hover:text-fg sm:block">
          <span className="link-slide">{linkText}</span>{" "}
          <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      )}
    </FadeIn>
  );
}
