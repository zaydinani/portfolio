import type { Metadata } from "next";
import { BlogBrowser } from "@/components/filters";
import { Container, PageIntro } from "@/components/ui";
import { getAllCategories, getAllTags, getSummaries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Short, practical pieces on websites, products, and what actually brings in customers.",
};

export default function BlogPage() {
  return (
    <>
      <PageIntro label="Writings · Blog" title="Ideas on building and growing.">
        Short, practical pieces on websites, products, and what actually brings in customers.
      </PageIntro>
      <Container>
        <BlogBrowser posts={getSummaries("blog")} categories={getAllCategories()} tags={getAllTags()} />
      </Container>
    </>
  );
}
