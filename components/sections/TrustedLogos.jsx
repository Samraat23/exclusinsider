import FadeInUp from "@/components/motion/FadeInUp";
import MarqueeRow from "@/components/ui/MarqueeRow";
import homeData from "@/data/home.json";

export default function TrustedLogos() {
  const { trustedLogos } = homeData;

  return (
    <section className="border-b border-brass/10 bg-midnight-light/30 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeInUp className="mb-8 flex flex-col items-center gap-2 text-center">
          <span className="eyebrow">{trustedLogos.eyebrow}</span>
          <p className="text-sm text-cream-dim">{trustedLogos.heading}</p>
        </FadeInUp>
      </div>
      <MarqueeRow items={trustedLogos.logos} />
    </section>
  );
}
