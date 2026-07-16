import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import homeData from "@/data/home.json";

export default function Stats() {
  const { stats } = homeData;

  return (
    <section className="border-b border-brass/10 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={stats.eyebrow} heading={stats.heading} />

        <StaggerContainer className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.items.map((item) => (
            <StaggerItem key={item.label} className="hairline-frame flex flex-col items-center gap-2 rounded-sm py-10 text-center">
              <div className="font-display text-4xl sm:text-5xl text-brass">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </div>
              <p className="mt-1 text-xs sm:text-sm uppercase tracking-[0.15em] text-cream-dim">
                {item.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
