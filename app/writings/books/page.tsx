import type { Metadata } from "next";
import { BookBrowser } from "@/components/filters";
import { Container, PageIntro } from "@/components/ui";
import { getAllGenres, getSummaries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book Reviews",
  description: "What I've read, what stuck, and whether I'd recommend it to a business owner.",
};

export default function BooksPage() {
  return (
    <>
      <PageIntro label="Writings · Book Reviews" title="Books worth your time.">
        What I&apos;ve read, what stuck, and whether I&apos;d recommend it to a business owner.
      </PageIntro>
      <Container>
        <BookBrowser books={getSummaries("books")} genres={getAllGenres()} />
      </Container>
    </>
  );
}
