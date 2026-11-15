# Content guide

Blog posts, newsletter issues and book reviews are plain `.mdx` files in this
repo. There is no CMS and no database: **adding a file and pushing it is publishing.**

The sample files are working examples. Copy one, change it, and you have a new post.

| Type        | Files go in           | Images go in                    | Live at                         | Copy this example                                      |
| ----------- | --------------------- | ------------------------------- | ------------------------------- | ------------------------------------------------------ |
| Blog post   | `content/blog/`       | `public/content/blog/`          | `/writings/blog/<slug>`         | `content/blog/fast-simple-website.mdx`                 |
| Newsletter  | `content/newsletter/` | `public/content/newsletter/`    | `/writings/newsletter/<slug>`   | `content/newsletter/001-start-with-the-phone-call.mdx` |
| Book review | `content/books/`      | `public/content/books/`         | `/writings/books/<slug>`        | `content/books/the-mom-test.mdx`                       |

---

## 1. Add a blog post

1. Create `content/blog/my-new-post.mdx`. The filename becomes the URL
   (`/writings/blog/my-new-post`) unless you set `slug` yourself.
2. Put a cover image in `public/content/blog/` (JPG, PNG, WebP or SVG; roughly 16:10 looks best).
3. Start the file with this frontmatter, then write the post below it:

```mdx
---
title: "Your post title"
date: 2026-11-03            # YYYY-MM-DD. Newest posts show first.
excerpt: "One or two sentences shown on cards and in search/social previews."
coverImage: /content/blog/my-cover.jpg   # path inside /public, starting with /
category: Websites          # one category; becomes a filter on the blog page
tags: [Strategy, Restaurants]  # any number; also filters
featured: false             # true = shown big at the top of the blog page (keep only one true)
published: true             # false = hidden everywhere (a draft)
# slug: custom-url          # optional; defaults to the filename
---

Your first paragraph...

## A section heading

Text...
```

- `##` and `###` headings automatically build the "On this page" table of contents.
- Read time is calculated for you. Don't add it.

## 2. Add a newsletter issue

Create `content/newsletter/004-your-title.mdx` (the number prefix just keeps files in order):

```mdx
---
title: "Issue title"
slug: your-title            # the URL: /writings/newsletter/your-title
date: 2026-11-07
issueNumber: 4              # shown as #004
excerpt: "One sentence about this issue."
published: true
---
```

Newsletter issues don't have a cover image.

## 3. Add a book review

1. Put the book cover in `public/content/books/` (a 2:3 portrait image works best).
2. Create `content/books/book-name.mdx`:

```mdx
---
title: "Book title"
author: Author Name
date: 2026-11-10            # when you read/reviewed it
coverImage: /content/books/book-name.jpg
rating: 4                   # whole number from 1 to 5
genre: Business             # becomes a filter on the books page
excerpt: "Your one-line verdict."
published: true
---
```

---

## What you can use inside a post

Normal Markdown works: **bold**, *italic*, lists, numbered lists, links, `inline code`,
tables, and `>` quotes. A few extras:

**Links.** `[text](/contact)` for pages on this site, `[text](https://example.com)` for
other sites (these open in a new tab).

**Images.** Put the file in `public/content/<type>/`, then:

```md
![Describe the image for screen readers](/content/blog/my-image.png "Optional caption shown under it")
```

Width and height are read from the file automatically, and images lazy-load and fade in.

**Code blocks.** Wrap code in three backticks and name the language for a small label:

````md
```html
<title>My page</title>
```
````

**Callouts.** For a highlighted box:

```mdx
<Callout type="tip" title="Optional title">
Text inside the box. Markdown like [links](/contact) works here.
</Callout>
```

`type` can be `note`, `tip` or `warning`.

> Component attributes must be plain text in quotes (`type="tip"`). Curly-brace
> JavaScript like `{1 + 1}` is switched off in posts for safety.

If something in a file is wrong (a missing title, a rating of 7, an image path that
doesn't exist), the build stops and tells you which file and which field to fix.

---

## Preview locally

```bash
npm run dev
```

Then open http://localhost:3000. New files show up on the next page load. If a page
looks stale after editing, restart `npm run dev`.

To check that everything builds before publishing:

```bash
npm run build
```

## Publish

Commit the new `.mdx` file and its images, then push:

```bash
git add content public/content
git commit -m "Add post: your title"
git push
```

Your hosting (for example Vercel) rebuilds the site from the push, and the post goes live.

## Drafts and unpublishing

Set `published: false` in the frontmatter. The post disappears from every list and its
page returns "not found". Set it back to `true` to publish again.

## Delete the sample content

All sample files say "PLACEHOLDER CONTENT" at the top. To remove them:

1. Delete the files in `content/blog/`, `content/newsletter/` and `content/books/`.
2. Delete their images in `public/content/blog/` and `public/content/books/`.

The pages keep working with no posts; they just show empty lists until you add your own.
Do this after you have at least one post of your own of each type if you'd rather the
home page sections never look empty.

---

## Change the site's colors

Every color on the site lives in one file: **`styles/theme.css`**.

- The `:root { ... }` block is **light mode**.
- The `.dark { ... }` block is **dark mode**.
- Each line has a comment saying what it's used for (page background, cards, muted text,
  borders, the green accent, the dark newsletter band, code blocks, callouts...).

Change a value, save, and it updates everywhere, including the social-share images.
Components never use hex codes directly, so there's nothing else to hunt down.

Example: to make the accent a little deeper in both modes, change `--accent` in both blocks.
If you change `--bg` or `--fg`, check that text stays easy to read
(aim for a contrast ratio of at least 4.5:1; any online "contrast checker" will tell you).
