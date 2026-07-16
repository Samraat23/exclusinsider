import Badge from "@/components/ui/Badge";
import RevealText from "@/components/motion/RevealText";
import FadeInUp from "@/components/motion/FadeInUp";

/**
 * Shared interior-page hero: eyebrow badge + redacted-bar headline + short
 * subcopy over a vignette backdrop. Used on About, Services index, Blog
 * index, Team index, and Contact.
 */
export default function PageHero({ eyebrow, title, subcopy, dossierNumber }) {
  return (
    <section className="relative overflow-hidden border-b border-brass/10 py-28">
      <div className="vignette-spotlight" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center lg:px-10">
        {dossierNumber && (
          <span className="mb-4 font-display text-xs tracking-[0.3em] text-brass/50">
            FILE NO. {dossierNumber}
          </span>
        )}
        <FadeInUp>
          <Badge>{eyebrow}</Badge>
        </FadeInUp>
        <RevealText
          as="h1"
          text={title}
          className="mt-6 font-display text-5xl sm:text-6xl leading-[1.08] text-cream text-balance"
        />
        {subcopy && (
          <FadeInUp delay={0.25}>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-cream-dim">
              {subcopy}
            </p>
          </FadeInUp>
        )}
      </div>
    </section>
  );
}
