import RevealText from "@/components/motion/RevealText";
import FadeInUp from "@/components/motion/FadeInUp";

/**
 * Standard section header: eyebrow label + redacted-bar reveal headline +
 * optional supporting copy. Used at the top of nearly every homepage section.
 */
export default function SectionHeading({
  eyebrow,
  heading,
  body,
  align = "center",
  headingAs = "h2",
  className = "",
}) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-5 ${alignment} max-w-2xl ${className}`}>
      {eyebrow && (
        <FadeInUp>
          <span className="eyebrow">{eyebrow}</span>
        </FadeInUp>
      )}
      <RevealText
        as={headingAs}
        text={heading}
        className="font-display text-4xl sm:text-5xl leading-[1.08] text-cream text-balance"
      />
      {body && (
        <FadeInUp delay={0.15}>
          <p className="text-cream-dim text-base sm:text-lg leading-relaxed">{body}</p>
        </FadeInUp>
      )}
    </div>
  );
}
