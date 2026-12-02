import { socials } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "./icons";

const icons = {
  Facebook: FacebookIcon,
  X: XIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
};

/** Round green icons with a light border. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {socials.map(({ name, href }) => {
        const Icon = icons[name];
        return (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="group flex h-10 w-10 items-center justify-center rounded-full text-accent ring-1 ring-border-strong transition-all duration-300 hover:-translate-y-1 hover:bg-accent/15 hover:ring-accent hover:shadow-[0_8px_16px_-8px_var(--accent-glow)]"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
