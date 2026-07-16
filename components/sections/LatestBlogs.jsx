import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import homeData from "@/data/home.json";
import blogsData from "@/data/blogs.json";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function LatestBlogs() {
  const { latestBlogs } = homeData;
  const featured = blogsData.slice(0, 3);

  return (
    <section className="border-b border-brass/10 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={latestBlogs.eyebrow} heading={latestBlogs.heading} />

        <StaggerContainer className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((post) => (
            <StaggerItem key={post.slug}>
              <Card as={Link} href={`/blog/${post.slug}`} className="flex h-full flex-col">
                <span className="eyebrow">{post.category}</span>
                <h3 className="mt-4 font-display text-xl leading-snug text-cream">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-brass/15 pt-4 text-xs text-cream-dim">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readTime}</span>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex justify-center">
          <Button href="/blog" variant="outline">
            Read The Full Briefing
          </Button>
        </div>
      </div>
    </section>
  );
}
