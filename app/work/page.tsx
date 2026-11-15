import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { ProjectCard } from "@/components/cards";
import { QuasartButton } from "@/components/quasart-link";
import { ContactCta } from "@/components/sections";
import { Container, PageIntro } from "@/components/ui";
import { workProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "A few client projects I built with Quasart: what the problem was, what we did, and how it turned out.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro label="Work" title="Work that moved the numbers.">
        Real projects for real businesses. Each one built to solve a specific problem.
      </PageIntro>

      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workProjects.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.08}>
              <ProjectCard project={p} />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-14 border-t border-border pt-10">
          {/* TODO: adjust this line if the wording doesn't fit */}
          <p className="max-w-xl text-muted">
            These are a few projects I worked on closely. The rest of our client work lives on Quasart&apos;s site.
          </p>
          <QuasartButton placement="work-page" className="mt-6">
            See all work at Quasart
          </QuasartButton>
        </FadeIn>
      </Container>

      <ContactCta />
    </>
  );
}
