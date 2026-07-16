import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import Card from "@/components/ui/Card";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import blogsData from "@/data/blogs.json";

export const metadata = {
  title: "Blog",
  description:
    "Field notes on SEO, web development, lifecycle marketing, and paid social from the operators running ExclusInsider's client accounts.",
};

const PAGE_SIZE = 4;

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogIndexPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams?.category || "All";
  const currentPage = Math.max(1, Number(resolvedParams?.page) || 1);

  const categories = ["All", ...new Set(blogsData.map((post) => post.category))];

  const filtered =
    activeCategory === "All"
      ? blogsData
      : blogsData.filter((post) => post.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const buildHref = (category, page) => {
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (page > 1) params.set("page", String(page));
    const query = params.toString();
    return query ? `/blog?${query}` : "/blog";
  };

  return (
    <>
      <PageHero
        eyebrow="The Briefing"
        title="Field Notes From Inside The Work"
        subcopy="No recycled listicles. Every post is written by the strategist who ran the play — with the numbers left in."
      />

      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Link
                key={category}
                href={buildHref(category, 1)}
                className={`focus-gold rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  category === activeCategory
                    ? "border-brass bg-brass text-midnight"
                    : "border-brass/30 text-cream-dim hover:border-brass hover:text-brass"
                }`}
              >
                {category}
              </Link>
            ))}
          </div>

          <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {paginated.map((post) => (
              <StaggerItem key={post.slug}>
                <Card as={Link} href={`/blog/${post.slug}`} className="flex h-full flex-col">
                  <span className="eyebrow">{post.category}</span>
                  <h2 className="mt-4 font-display text-2xl leading-snug text-cream">{post.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-brass/15 pt-4 text-xs text-cream-dim">
                    <span>{post.author}</span>
                    <span>{formatDate(post.date)}</span>
                    <span>{post.readTime}</span>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {paginated.length === 0 && (
            <p className="mt-14 text-center text-cream-dim">No entries filed under this category yet.</p>
          )}

          {totalPages > 1 && (
            <nav className="mt-14 flex items-center justify-center gap-2" aria-label="Blog pagination">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link
                  key={page}
                  href={buildHref(activeCategory, page)}
                  className={`focus-gold flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-colors ${
                    page === safePage
                      ? "border-brass bg-brass text-midnight"
                      : "border-brass/30 text-cream-dim hover:border-brass hover:text-brass"
                  }`}
                  aria-current={page === safePage ? "page" : undefined}
                >
                  {page}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
