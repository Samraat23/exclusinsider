import FadeInUp from "@/components/motion/FadeInUp";
import RevealText from "@/components/motion/RevealText";
import Button from "@/components/ui/Button";
import homeData from "@/data/home.json";

export default function About() {
  const { about } = homeData;

  return (
    <section className="relative overflow-hidden border-b border-brass/10 py-24">
      <div className="vignette-spotlight opacity-60" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <FadeInUp>
            <span className="eyebrow">{about.eyebrow}</span>
          </FadeInUp>
          <RevealText
            as="h2"
            text={about.heading}
            className="mt-5 font-display text-4xl sm:text-5xl leading-[1.1] text-cream text-balance"
          />
          <FadeInUp delay={0.2}>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-cream-dim">{about.body}</p>
          </FadeInUp>
          <FadeInUp delay={0.3}>
            <div className="mt-8">
              <Button href={about.cta.href} variant="outline">
                {about.cta.label}
              </Button>
            </div>
          </FadeInUp>
        </div>

        <FadeInUp delay={0.2} className="hairline-frame relative flex flex-col justify-center gap-6 rounded-sm bg-midnight-light/50 p-10">
          {about.points.map((point, i) => (
            <div key={point} className="flex items-start gap-4">
              <span className="font-display text-brass/70">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-cream">{point}</span>
            </div>
          ))}
        </FadeInUp>
      </div>
    </section>
  );
}
