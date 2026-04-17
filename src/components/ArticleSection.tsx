import { CalendarDays, Clock3, User2, ArrowRight } from "lucide-react";

type ArticleMedia = {
  src: string;
  alt: string;
  caption?: string;
};

type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; media: ArticleMedia }
  | { type: "list"; items: string[] };

type ArticleExample = {
  eyebrow: string;
  title: string;
  text: string;
  image: ArticleMedia;
};

type Article = {
  category: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  readTime: string;
  hero: ArticleMedia;
  featuredQuote: {
    text: string;
    author: string;
  };
  tags: string[];
  content: ArticleBlock[];
  relatedLinks: Array<{ label: string; href: string }>;
};

const defaultContent: ArticleBlock[] = [
  {
    type: "paragraph",
    text:
      "Use this section for long-form blog posts, company updates, case studies, or editorial writeups. It is designed to feel calm and readable while still supporting visual storytelling.",
  },
  {
    type: "heading",
    text: "Build the narrative",
  },
  {
    type: "paragraph",
    text:
      "Combine lead paragraphs, supporting images, pull quotes, and short lists to keep the piece moving. This layout works well for announcements, launches, tutorials, and thought leadership pieces.",
  },
  {
    type: "list",
    items: ["Lead image or gallery", "Reading-friendly typography", "Callout quotes or notes", "Tags and related links"],
  },
];

const article: Article = {
  category: "Article",
  title: "How School Petal Helps Schools Run Better Every Day",
  summary:
    "A flexible article layout you can reuse for blog posts, announcements, stories, and editorial writeups.",
  author: "School Petal",
  date: "April 17, 2026",
  readTime: "5 min read",
  hero: {
    src: "/hero-dashboard.png",
    alt: "Dashboard view for School Petal",
    caption: "A simple hero image area for the article header.",
  },
  featuredQuote: {
    text: "Good writeups need space for images, quotes, and structure, not just paragraphs.",
    author: "School Petal",
  },
  tags: ["Editorial", "Writeup", "Story"],
  content: defaultContent,
  relatedLinks: [
    { label: "Read more updates", href: "#" },
    { label: "Browse features", href: "#features" },
  ],
};

const articleExamples: ArticleExample[] = [
  {
    eyebrow: "Feature Story",
    title: "How one school improved communication",
    text:
      "A story-driven layout that pairs a strong image with a short, readable summary and a clear action point.",
    image: {
      src: "/hero-dashboard.png",
      alt: "School dashboard illustration",
      caption: "Feature story card example.",
    },
  },
  {
    eyebrow: "Announcement",
    title: "New term updates for parents",
    text:
      "Use a compact card to highlight a post, event, or update with one paragraph, one visual, and one key takeaway.",
    image: {
      src: "/ai-tutor-chat.png",
      alt: "AI tutor chat illustration",
      caption: "Announcement card example.",
    },
  },
  {
    eyebrow: "Case Study",
    title: "What changed after digitizing operations",
    text:
      "A more editorial card that can preview a longer writeup with metrics, quotes, or supporting media.",
    image: {
      src: "/hero-dashboard.png",
      alt: "Dashboard and metrics illustration",
      caption: "Case study card example.",
    },
  },
  {
    eyebrow: "Announcement",
    title: "New term updates for parents",
    text:
      "Use a compact card to highlight a post, event, or update with one paragraph, one visual, and one key takeaway.",
    image: {
      src: "/ai-tutor-chat.png",
      alt: "AI tutor chat illustration",
      caption: "Announcement card example.",
    },
  },
];

export default function ArticleSection() {
  const blocks: ArticleBlock[] = article.content;

  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-petal">
            {article.category}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{article.summary}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
              <User2 className="h-4 w-4 text-petal" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
              <CalendarDays className="h-4 w-4 text-petal" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
              <Clock3 className="h-4 w-4 text-petal" />
              {article.readTime}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <article className="space-y-8">
            {blocks.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2 key={`${block.text}-${index}`} className="font-heading text-2xl font-semibold text-foreground">
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "paragraph") {
                return (
                  <p key={`${block.text}-${index}`} className="text-base leading-8 text-foreground/85">
                    {block.text}
                  </p>
                );
              }

              if (block.type === "image") {
                return (
                  <figure key={`${block.media.src}-${index}`} className="overflow-hidden rounded-2xl border border-border bg-card">
                    <img
                      src={block.media.src}
                      alt={block.media.alt}
                      className="h-auto w-full object-cover"
                      loading="lazy"
                    />
                    {block.media.caption && (
                      <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                        {block.media.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <ul key={`list-${index}`} className="space-y-3 rounded-2xl border border-border bg-surface p-6">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-7 text-foreground/85">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-petal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            })}

            {article.featuredQuote && (
              <blockquote className="rounded-3xl border border-petal/20 bg-petal/5 p-6 sm:p-8">
                <p className="font-heading text-2xl leading-snug text-foreground">“{article.featuredQuote.text}”</p>
                {article.featuredQuote.author && (
                  <footer className="mt-4 text-sm font-medium text-muted-foreground">
                    — {article.featuredQuote.author}
                  </footer>
                )}
              </blockquote>
            )}

          </article>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg font-semibold text-foreground">Tags</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {article.relatedLinks.length > 0 && (
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <h3 className="font-heading text-lg font-semibold text-foreground">Related Links</h3>
                <div className="mt-4 space-y-3">
                  {article.relatedLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-petal/40 hover:text-petal"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <div className="mx-auto mt-16 max-w-7xl space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-petal">Examples</p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-foreground">
              Three card-style article examples
            </h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {articleExamples.map((example, index) => (
              <article
                key={example.title}
                className={`group w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  index === 0
                    ? "md:basis-[calc(50%-0.5rem)] lg:basis-[calc(40%-0.5rem)]"
                    : "md:basis-[calc(50%-0.5rem)] lg:basis-[calc(30%-0.5rem)]"
                }`}
              >
                <div className="relative">
                  <img
                    src={example.image.src}
                    alt={example.image.alt}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                      index === 0 ? "h-52 sm:h-60" : "h-40 sm:h-48"
                    }`}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className={`space-y-2.5 ${index === 0 ? "p-5 sm:p-6" : "p-4 sm:p-5"}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-petal/90">
                    {example.eyebrow}
                  </p>
                  <h4
                    className={`font-heading font-semibold text-foreground ${
                      index === 0 ? "text-xl sm:text-2xl" : "text-lg"
                    }`}
                  >
                    {example.title}
                  </h4>
                  <p className={`leading-6 text-muted-foreground ${index === 0 ? "text-sm" : "text-sm"}`}>
                    {example.text}
                  </p>
                  {example.image.caption && (
                    <p className="text-xs text-muted-foreground/90">{example.image.caption}</p>
                  )}
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-petal transition-colors hover:text-petal/80"
                  >
                    Read full writeup
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}