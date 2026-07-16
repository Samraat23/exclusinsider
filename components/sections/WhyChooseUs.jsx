import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import { IconSeal } from "@/components/ui/Icons";
import homeData from "@/data/home.json";

export default function WhyChooseUs() {
  const { whyChooseUs } = homeData;

  return (
    <section className="relative border-b border-brass/10 bg-[linear-gradient(180deg,rgba(122,31,43,0.08)_0%,transparent_100%)] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={whyChooseUs.eyebrow} heading={whyChooseUs.heading} />

        <StaggerContainer className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
          {whyChooseUs.items.map((item) => (
            <StaggerItem key={item.title} className="flex gap-5">
              <span className="mt-1 shrink-0 text-brass">
                <IconSeal className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-xl text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-dim">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
