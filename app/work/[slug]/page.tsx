import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/fade-in";
import { Gallery } from "@/components/gallery";
import { QuasartLink } from "@/components/quasart-link";
import { BackLink, Container, Cover, Label, Tag } from "@/components/ui";
import { getProject, workProjects } from "@/lib/projects";

export function generateStaticParams() {
  return workProjects.map((p) => ({ slug: p.slug }));
}

const short = (text: string, max = 155) => (text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const description = short(project.overview);
  return {
    title: project.name,
    description,
    openGraph: {
      title: project.name,
      description,
      images: project.cover ? [{ url: project.cover, alt: `${project.name} website` }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <Container narrow className="pt-10 md:pt-14">
      <BackLink href="/work">Back to Work</BackLink>

      {/* 1. Header */}
      <FadeIn className="mt-10">
        <Tag>{project.industry}</Tag>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{project.name}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{project.overview}</p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-medium"
          >
            <span className="link-slide">Visit the live site</span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        )}
      </FadeIn>

      {project.cover && (
        <div className="mt-12">
          <Cover
            preload
            top
            src={project.cover}
            alt={`${project.name} website`}
            ratio={project.coverSize ? Math.max(project.coverSize.width / project.coverSize.height, 1.2) : undefined}
            sizes="(min-width: 896px) 848px, 100vw"
          />
        </div>
      )}

      <div className="mt-14 space-y-12">
        {project.problem && (
          <Block label="The problem">
            <p className="text-lg leading-relaxed">{project.problem}</p>
          </Block>
        )}

        {project.approach.length > 0 && (
          <Block label="What we did">
            <ul className="space-y-3">
              {project.approach.map((step) => (
                <li key={step} className="flex gap-3 text-lg leading-relaxed">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {step}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.services.length > 0 && (
          <Block label="Services">
            <div className="flex flex-wrap gap-2">
              {project.services.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Block>
        )}

        {project.outcome && (
          <Block label="The result">
            <p className="text-lg leading-relaxed">{project.outcome}</p>
          </Block>
        )}
      </div>

      {project.desktopShots.length > 0 && (
        <FadeIn className="mt-16">
          <Label>Desktop</Label>
          <div className="mt-4">
            <Gallery shots={project.desktopShots} label={`${project.name} desktop`} />
          </div>
        </FadeIn>
      )}

      {project.phoneShots.length > 0 && (
        <FadeIn className="mt-12">
          <Label>Mobile</Label>
          <div className="mt-4">
            <Gallery shots={project.phoneShots} label={`${project.name} mobile`} kind="phone" />
          </div>
        </FadeIn>
      )}

      <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <BackLink href="/work">Back to Work</BackLink>
        <p className="text-sm text-muted">
          Built with{" "}
          <QuasartLink placement="work-detail" className="group text-fg">
            <span className="link-slide">Quasart</span> <span aria-hidden>↗</span>
          </QuasartLink>
        </p>
      </div>
    </Container>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <FadeIn>
      <Label>{label}</Label>
      <div className="mt-4">{children}</div>
    </FadeIn>
  );
}
