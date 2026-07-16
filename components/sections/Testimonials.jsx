import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import { IconQuote } from "@/components/ui/Icons";
import homeData from "@/data/home.json";
import testimonialsData from "@/data/testimonials.json";

export default function Testimonials() {
  const { testimonials } = homeData;
  const featured = testimonialsData.slice(0, 3);

  return (
    <section className="border-b border-brass/10 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={testimonials.eyebrow} heading={testimonials.heading} />

        <StaggerContainer className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((t) => (
            <StaggerItem key={t.id}>
              <Card className="flex h-full flex-col">
                <IconQuote className="h-7 w-7 text-brass/50" />
                <p className="mt-5 flex-1 font-display text-lg leading-relaxed text-cream text-balance">
                  “{t.quote}”
                </p>
                <div className="mt-6 border-t border-brass/15 pt-5">
                  <p className="text-sm font-semibold text-cream">{t.name}</p>
                  <p className="text-xs text-cream-dim">{t.title}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.1em] text-brass">{t.result}</p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
