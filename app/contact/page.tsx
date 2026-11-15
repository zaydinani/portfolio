import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { FadeIn } from "@/components/fade-in";
import { IconTile, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { QuasartLink } from "@/components/quasart-link";
import { SocialLinks } from "@/components/social";
import { Container, Label } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Zayd Inani by email, WhatsApp or phone. For business and website projects, see Quasart.",
};

const methods = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: MailIcon, external: false },
  { label: "WhatsApp", value: "Message on WhatsApp", href: site.whatsapp, icon: WhatsAppIcon, external: true },
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, icon: PhoneIcon, external: false },
];

export default function ContactPage() {
  return (
    <Container className="pt-12 md:pt-16">
      <FadeIn>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Contact</h1>
        {/* TODO: placeholder line, adjust the wording if needed */}
        <p className="mt-4 text-lg text-muted">
          For business and website projects, visit{" "}
          <QuasartLink placement="contact" className="group text-fg">
            <span className="link-slide">quasart.studio</span> <span aria-hidden>↗</span>
          </QuasartLink>
          .
        </p>
      </FadeIn>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <ul className="space-y-4">
          {methods.map(({ label, value, href, icon: Icon, external }, i) => (
            <li key={label}>
              <FadeIn delay={i * 0.08}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="card group flex items-center gap-5 bg-surface p-5 hover:bg-surface-hover"
                >
                  <IconTile><Icon /></IconTile>
                  <div>
                    <Label>{label}</Label>
                    <span className="link-slide mt-1.5 inline-block text-lg">{value}</span>
                  </div>
                </a>
              </FadeIn>
            </li>
          ))}
          <li>
            <FadeIn delay={0.3}>
              <div className="px-1 pt-4">
                <Label>Follow</Label>
                <SocialLinks className="mt-3" />
              </div>
            </FadeIn>
          </li>
        </ul>
        <FadeIn delay={0.1}>
          <ContactForm />
        </FadeIn>
      </div>
    </Container>
  );
}
