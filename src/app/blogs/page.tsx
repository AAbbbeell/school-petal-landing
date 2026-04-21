import { blogExamples } from "@/lib/blogExamples";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BlogExamplesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-petal">Blog Examples</p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Editorial and Article Layout Ideas
            </h1>
            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
              Use these examples as templates for stories, product updates, guides, and school success
              writeups.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-6">
            {blogExamples.map((post, index) => (
              <article
                key={`${post.title}-${index}`}
                className="group w-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]"
              >
                <img
                  src={post.image}
                  alt={post.alt}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />

                <div className="space-y-3 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-petal">{post.category}</p>
                  <h2 className="font-heading text-xl font-semibold text-foreground">{post.title}</h2>
                  <p className="text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
                  <a
                    href={post.href}
                    className="inline-flex items-center text-sm font-semibold text-petal transition-colors hover:text-petal/80"
                  >
                    Read article
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}