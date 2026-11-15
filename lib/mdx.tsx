import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { mdxComponents } from "@/components/mdx";

/**
 * Compiles an MDX body (frontmatter already removed) into React.
 * - remark-gfm: tables, ~~strikethrough~~, task lists, autolinks
 * - rehype-slug: gives every heading an id (used by the table of contents)
 * - rehype-autolink-headings: makes headings linkable
 *
 * Cached ("use cache"), so each post is compiled once at build time.
 */
export async function renderMdx(source: string) {
  "use cache";
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: "heading-link" } }]],
      },
    },
  });
  return content;
}
