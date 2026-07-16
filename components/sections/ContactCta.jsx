import FadeInUp from "@/components/motion/FadeInUp";
import RevealText from "@/components/motion/RevealText";
import Button from "@/components/ui/Button";
import homeData from "@/data/home.json";

export default function ContactCta() {
  const { contactCta } = homeData;

  return (
    <section className="relative overflow-hidden py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(122,31,43,0.28) 0%, rgba(11,14,26,0) 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center lg:px-10">
        <FadeInUp>
          <span className="eyebrow">{contactCta.eyebrow}</span>
        </FadeInUp>
        <RevealText
          as="h2"
          text={contactCta.heading}
          className="font-display text-4xl sm:text-5xl leading-tight text-cream text-balance"
        />
        <FadeInUp delay={0.2}>
          <p className="max-w-xl text-cream-dim">{contactCta.body}</p>
        </FadeInUp>
        <FadeInUp delay={0.3}>
          <Button href="/contact" size="lg" className="mt-2">
            {contactCta.ctaLabel}
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
}
