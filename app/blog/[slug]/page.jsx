import { notFound } from "next/navigation";
import Link from "next/link";
import blogsData from "@/data/blogs.json";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import RevealText from "@/components/motion/RevealText";
import FadeInUp from "@/components/motion/FadeInUp";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import ContactCta from "@/components/sections/ContactCta";

export function generateStaticParams() {
  return blogsData.map((post) => ({ slug: post.slug }));
}

function getPost(slug) {
  return blogsData.find((post) => post.slug === slug);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const related = blogsData
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  const fallbackRelated =
    related.length > 0 ? related : blogsData.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        <section className="relative overflow-hidden border-b border-brass/10 py-28">
          <div className="vignette-spotlight" />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center lg:px-10">
            <FadeInUp>
              <Badge>{post.category}</Badge>
            </FadeInUp>
            <RevealText
              as="h1"
              text={post.title}
              className="mt-6 font-display text-4xl sm:text-5xl leading-[1.1] text-cream text-balance"
            />
            <FadeInUp delay={0.25}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.15em] text-cream-dim">
                <span>By {post.author}</span>
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>
            </FadeInUp>
          </div>
        </section>

        <section className="border-b border-brass/10 py-20">
          <div className="mx-auto max-w-2xl px-6 lg:px-10">
            <FadeInUp>
              <div className="flex flex-col gap-6 text-base leading-relaxed text-cream-dim">
                {post.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-2 border-t border-brass/15 pt-8">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-brass/25 px-3 py-1 text-xs text-brass"
                  >
                    #{tag.replace(/\s+/g, "")}
                  </span>
                ))}
              </div>
            </FadeInUp>
          </div>
        </section>
      </article>

      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">Continue Reading</span>
          <h2 className="mt-3 font-display text-3xl text-cream">More From The Briefing</h2>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {fallbackRelated.map((p) => (
              <StaggerItem key={p.slug}>
                <Card as={Link} href={`/blog/${p.slug}`} className="flex h-full flex-col">
                  <span className="eyebrow">{p.category}</span>
                  <h3 className="mt-4 font-display text-xl leading-snug text-cream">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">{p.excerpt}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
