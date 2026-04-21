import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarDays, Clock3, User2, ArrowLeft } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogExamples } from "@/lib/blogExamples";

interface BlogArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogExamples.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = blogExamples.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = blogExamples.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <Link
            href="/blogs"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-petal transition-colors hover:text-petal/80"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all articles
          </Link>

          <article className="space-y-8">
            <header className="space-y-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-petal">
                  {article.category}
                </p>
                <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {article.title}
                </h1>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-b border-border py-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <User2 className="h-4 w-4 text-petal" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-petal" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-petal" />
                  {article.readTime}
                </span>
              </div>
            </header>

            <img
              src={article.image}
              alt={article.alt}
              className="h-auto w-full rounded-2xl border border-border object-cover"
            />

            <div className="prose prose-sm max-w-none sm:prose-base lg:prose-lg dark:prose-invert">
              {article.content.split("\n\n").map((paragraph, index) => {
                if (paragraph.trim().startsWith("-")) {
                  const items = paragraph
                    .split("\n")
                    .filter((item) => item.trim().startsWith("-"))
                    .map((item) => item.replace(/^-\s*/, ""));
                  return (
                    <ul key={index} className="space-y-3 rounded-2xl border border-border bg-surface p-6">
                      {items.map((item) => (
                        <li key={item} className="flex gap-3 text-base leading-7 text-foreground/85">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-petal" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <p key={index} className="text-base leading-8 text-foreground/85">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="mt-12 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h3 className="font-heading text-lg font-semibold text-foreground">Share this article</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                    `https://schoolpetal.com/blogs/${article.slug}`
                  )}&text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-petal/40 hover:text-petal"
                >
                  Share on Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `https://schoolpetal.com/blogs/${article.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-petal/40 hover:text-petal"
                >
                  Share on LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-12 rounded-3xl border border-petal/20 bg-petal/5 p-6 sm:p-8">
              <h3 className="font-heading text-lg font-semibold text-foreground">More articles</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore other updates and guides from School Petal.
              </p>
              <Link
                href="/blogs"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-petal transition-colors hover:text-petal/80"
              >
                View all articles
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
