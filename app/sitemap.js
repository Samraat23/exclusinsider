import siteData from "@/data/site.json";
import servicesData from "@/data/services.json";
import blogsData from "@/data/blogs.json";
import teamData from "@/data/team.json";

export default function sitemap() {
  const base = siteData.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/blog",
    "/team",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const serviceRoutes = servicesData.map((service) => ({
    url: `${base}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes = blogsData.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const teamRoutes = teamData.map((member) => ({
    url: `${base}/team/${member.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...teamRoutes];
}
