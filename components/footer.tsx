import Link from "next/link";
import { site, writingsNav } from "@/lib/site";
import { QuasartLink } from "./quasart-link";
import { SocialLinks } from "./social";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <Container className="grid gap-10 py-14 text-sm md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-semibold">{site.name}</p>
          <p className="mt-2 max-w-xs text-muted">{site.tagline}</p>
        </div>
        <ul className="space-y-2.5">
          <li><Link href="/work" className="link-slide text-muted transition-colors hover:text-fg">Work</Link></li>
          <li><Link href="/how-i-work" className="link-slide text-muted transition-colors hover:text-fg">How I work</Link></li>
          {writingsNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-slide text-muted transition-colors hover:text-fg">{item.label}</Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2.5">
          <li><Link href="/contact" className="link-slide text-muted transition-colors hover:text-fg">Contact</Link></li>
          <li><a href={`mailto:${site.email}`} className="link-slide text-muted transition-colors hover:text-fg">{site.email}</a></li>
          <li>
            <QuasartLink placement="footer" className="group text-muted transition-colors hover:text-fg">
              <span className="link-slide">Quasart, my studio</span> <span aria-hidden>↗</span>
            </QuasartLink>
          </li>
        </ul>
      </Container>
      <Container className="flex flex-col gap-6 pb-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">© 2026 {site.name} · {site.role}</p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
