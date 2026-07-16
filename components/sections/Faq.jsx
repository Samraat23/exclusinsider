import SectionHeading from "@/components/ui/SectionHeading";
import FadeInUp from "@/components/motion/FadeInUp";
import Accordion from "@/components/ui/Accordion";
import homeData from "@/data/home.json";
import faqData from "@/data/faq.json";

export default function Faq() {
  const { faq } = homeData;

  return (
    <section className="border-b border-brass/10 py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <SectionHeading eyebrow={faq.eyebrow} heading={faq.heading} />
        <FadeInUp delay={0.15} className="mt-14">
          <Accordion items={faqData} />
        </FadeInUp>
      </div>
    </section>
  );
}
