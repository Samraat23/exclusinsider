import PageHero from "@/components/sections/PageHero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ContactCta from "@/components/sections/ContactCta";

export const metadata = {
  title: "Services",
  description:
    "Eight disciplines, one senior-led standard: web design, mobile apps, SEO, email marketing, social media, custom software, WordPress, and UI/UX design.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="The Services File"
        title="Eight Disciplines. Zero Junior Hand-Offs."
        subcopy="Every engagement is led by a senior operator in that discipline — not routed through an account manager relaying instructions to someone else's inbox."
      />
      <ServicesGrid />
      <WhyChooseUs />
      <ContactCta />
    </>
  );
}
