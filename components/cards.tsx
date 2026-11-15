import Link from "next/link";
import type { Product } from "@/lib/products";
import type { Project } from "@/lib/projects";
import type { Summary } from "@/lib/content";
import { formatDate, issueLabel } from "@/lib/format";
import { ProductTags } from "./product-tags";
import { Cover, Stars, Tag } from "./ui";

const cardLink = "card group block bg-surface p-3 hover:bg-surface-hover";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className={cardLink}>
      <Cover
        bare
        top
        aspect="aspect-[9/5]"
        src={project.cover}
        alt={`${project.name} website`}
        badge={project.industry}
        showLabel={false}
        sizes="(min-width: 768px) 540px, 100vw"
      />
      <div className="px-2 pb-3 pt-5">
        <h3 className="text-lg font-semibold tracking-tight">
          <span className="link-slide">{project.name}</span>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.overview}</p>
      </div>
    </Link>
  );
}

type Post = Summary<"blog">;

export function PostMeta({ post }: { post: Post }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="mr-1 font-mono text-xs text-muted">
        {formatDate(post.date)} · {post.readTime} min read
      </span>
      {post.tags.map((t) => <Tag key={t}>{t}</Tag>)}
    </div>
  );
}

export function ArticleCard({ post }: { post: Post }) {
  return (
    <Link href={`/writings/blog/${post.slug}`} className={`${cardLink} h-full`}>
      <Cover
        bare
        src={post.coverImage}
        alt={post.title}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="px-2 pb-3 pt-5">
        <h3 className="text-lg font-semibold tracking-tight">
          <span className="link-slide">{post.title}</span>
        </h3>
        <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
        <PostMeta post={post} />
      </div>
    </Link>
  );
}

/** `sm` is the compact version used on the home page. */
export function BookCard({ book, size = "md" }: { book: Summary<"books">; size?: "sm" | "md" }) {
  const small = size === "sm";
  return (
    <Link href={`/writings/books/${book.slug}`} className="group block">
      <Cover
        src={book.coverImage}
        alt={`Cover of ${book.title}`}
        aspect="aspect-[2/3]"
        showLabel={false}
        badge={`${book.rating}/5`}
        sizes={small ? "(min-width: 768px) 170px, 33vw" : "(min-width: 768px) 260px, 50vw"}
      />
      <h3 className={`mt-3 font-semibold tracking-tight ${small ? "text-sm" : "mt-4"}`}>
        <span className="link-slide">{book.title}</span>
      </h3>
      <p className={`mt-1 text-muted ${small ? "text-xs" : "text-sm"}`}>{book.author}</p>
      <div className="mt-1.5"><Stars rating={book.rating} /></div>
    </Link>
  );
}

export function IssueCard({ issue }: { issue: Summary<"newsletter"> }) {
  return (
    <Link href={`/writings/newsletter/${issue.slug}`} className="card group flex h-full flex-col justify-between gap-8 bg-surface p-5 hover:bg-surface-hover">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Issue {issueLabel(issue.issueNumber)}</p>
        <h3 className="mt-3 font-semibold tracking-tight">
          <span className="link-slide">{issue.title}</span>
        </h3>
      </div>
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{formatDate(issue.date)}</span>
        <span aria-hidden className="text-base transition-transform duration-300 group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className={`${cardLink} h-full`}>
      <Cover bare src={product.image} alt={`${product.name} preview`} sizes="(min-width: 768px) 540px, 100vw" />
      <div className="px-2 pb-3 pt-5">
        <ProductTags status={product.status} platform={product.platform} />
        <h3 className="mt-4 text-lg font-semibold tracking-tight">
          <span className="link-slide">{product.name}</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{product.tagline}</p>
      </div>
    </Link>
  );
}
