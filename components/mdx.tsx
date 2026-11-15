import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { imageSize } from "image-size";
import { isValidElement, type ComponentProps, type ReactNode } from "react";
import { FadeImage } from "./fade-image";

/**
 * How each MDX element renders. Typography for plain elements (paragraphs,
 * lists, tables, hr) lives in the `.mdx` rules in globals.css; everything here
 * uses the color tokens, so it follows light/dark mode automatically.
 */

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  const cls = "font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:decoration-fg";
  // Heading links added by rehype-autolink-headings: keep them plain
  if (href.startsWith("#")) return <a href={href} {...props}>{children}</a>;
  if (href.startsWith("/")) return <Link href={href} className={cls}>{children}</Link>;
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/**
 * Inline images: `![Alt text](/content/blog/picture.png "Optional caption")`.
 * Width and height are read from the file, so there is no layout shift, and the
 * image lazy-loads and fades in. Built from <span>s because Markdown wraps
 * images in a <p>, and a <figure> isn't allowed inside one.
 */
function MdxImage({ src, alt = "", title }: ComponentProps<"img">) {
  if (typeof src !== "string") return null;
  if (!src.startsWith("/")) {
    throw new Error(`[mdx] Images must live in /public and start with "/" (got "${src}")`);
  }
  const file = path.join(process.cwd(), "public", src);
  if (!fs.existsSync(file)) throw new Error(`[mdx] Image not found: public${src}`);
  const { width = 1200, height = 750 } = imageSize(fs.readFileSync(file));

  return (
    <span className="my-8 block">
      <span className="block overflow-hidden rounded-lg bg-subtle ring-1 ring-border-strong">
        <FadeImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="h-auto w-full"
        />
      </span>
      {title && <span className="mt-3 block text-center text-sm text-muted">{title}</span>}
    </span>
  );
}

function Pre({ children, ...props }: ComponentProps<"pre">) {
  // ```ts  ->  <pre><code className="language-ts">
  const lang =
    isValidElement<{ className?: string }>(children) &&
    /language-(\w+)/.exec(children.props.className ?? "")?.[1];
  return (
    <div className="group/code relative my-7">
      {lang && (
        <span className="absolute right-3 top-2.5 font-mono text-[11px] uppercase tracking-wider text-code-fg/50">
          {lang}
        </span>
      )}
      <pre
        {...props}
        className={`overflow-x-auto rounded-lg bg-code-bg p-5 ${lang ? "pt-9" : ""} font-mono text-[0.875rem] leading-relaxed text-code-fg ring-1 ring-border-strong`}
      >
        {children}
      </pre>
    </div>
  );
}

const calloutIcons = {
  note: "M12 8h.01M11 12h1v5h1",
  tip: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z",
  warning: "M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
};

/** `<Callout type="tip" title="Optional title">Text</Callout>`. type: note | tip | warning */
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof calloutIcons;
  title?: string;
  children: ReactNode;
}) {
  const label = title ?? { note: "Note", tip: "Tip", warning: "Heads up" }[type] ?? "Note";
  return (
    <aside className="callout my-8 rounded-lg border-l-[3px] border-callout-border bg-callout-bg px-5 py-4" role="note">
      <p className="flex items-center gap-2 font-semibold text-fg">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
          {type === "note" && <circle cx="12" cy="12" r="9" />}
          <path d={calloutIcons[type] ?? calloutIcons.note} />
        </svg>
        {label}
      </p>
      <div className="mt-1.5 text-fg/85 [&>p]:mt-2 [&>p:first-child]:mt-0">{children}</div>
    </aside>
  );
}

export const mdxComponents = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="mt-12 mb-4 scroll-mt-24 text-2xl font-semibold tracking-tight text-fg [&_a]:text-inherit" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="mt-9 mb-3 scroll-mt-24 text-xl font-semibold tracking-tight text-fg [&_a]:text-inherit" {...props} />
  ),
  a: Anchor,
  img: MdxImage,
  pre: Pre,
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote className="my-8 border-l-2 border-accent pl-5 text-lg italic text-fg/80 [&>p]:mt-0" {...props} />
  ),
  Callout,
};
