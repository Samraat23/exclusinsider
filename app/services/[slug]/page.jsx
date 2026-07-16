import { notFound } from "next/navigation";
import Link from "next/link";
import servicesData from "@/data/services.json";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICE_ICONS, IconArrowRight } from "@/components/ui/Icons";
import RevealText from "@/components/motion/RevealText";
import FadeInUp from "@/components/motion/FadeInUp";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import ContactCta from "@/components/sections/ContactCta";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

function getService(slug) {
  return servicesData.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} — ExclusInsider`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const Icon = SERVICE_ICONS[service.icon];
  const relatedServices = service.relatedSlugs
    .map((relatedSlug) => getService(relatedSlug))
    .filter(Boolean);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-brass/10 py-28">
        <div className="vignette-spotlight" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center lg:px-10">
          <span className="mb-4 font-display text-xs tracking-[0.3em] text-brass/50">
            DOSSIER NO. {service.dossierNumber}
          </span>
          <FadeInUp>
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-brass/50 text-brass">
              <Icon className="h-7 w-7" />
            </span>
          </FadeInUp>
          <FadeInUp delay={0.1}>
            <Badge className="mt-6">{service.title}</Badge>
          </FadeInUp>
          <RevealText
            as="h1"
            text={service.heroHeadline}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-cream text-balance"
          />
          <FadeInUp delay={0.3}>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-cream-dim">
              {service.heroSubcopy}
            </p>
          </FadeInUp>
          <FadeInUp delay={0.4}>
            <div className="mt-9">
              <Button href="/contact" size="lg">
                Request Access
              </Button>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Why It Works"
            heading="The Case For This Discipline"
            align="left"
          />
          <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {service.benefits.map((benefit, i) => (
              <StaggerItem
                key={benefit.title}
                className="hairline-frame rounded-sm bg-midnight-light/50 p-8"
              >
                <span className="font-display text-xs text-brass/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl text-cream">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                  {benefit.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-brass/10 bg-midnight-light/20 py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <SectionHeading eyebrow="What's Included" heading="Inside The Engagement" />
          <StaggerContainer className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.features.map((feature) => (
              <StaggerItem
                key={feature}
                className="flex items-start gap-3 rounded-sm border border-brass/15 bg-midnight/40 p-5"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                <span className="text-sm text-cream">{feature}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <SectionHeading eyebrow="The Process" heading="How We Run The Engagement" />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.workflow.map((step, i) => (
              <FadeInUp key={step.step} delay={i * 0.08} className="relative pl-6">
                <span className="absolute left-0 top-1 font-display text-3xl text-brass/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="ml-8 border-l border-brass/20 pl-6">
                  <h3 className="font-display text-lg text-cream">{step.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-dim">{step.description}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-b border-brass/10 bg-midnight-light/20 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <SectionHeading eyebrow="The Toolkit" heading="Built On Proven Infrastructure" />
          <FadeInUp delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="eyebrow rounded-full border border-brass/30 px-4 py-2 tracking-normal normal-case text-cream"
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Pricing CTA banner */}
      <section className="border-b border-brass/10 py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <FadeInUp>
            <div className="hairline-frame relative overflow-hidden rounded-sm bg-[linear-gradient(135deg,rgba(122,31,43,0.25),rgba(11,14,26,0.4))] p-10 sm:p-14 text-center">
              <span className="eyebrow">{service.pricingCta.eyebrow}</span>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl text-cream text-balance">
                {service.pricingCta.headline}
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream-dim">
                {service.pricingCta.body}
              </p>
              <div className="mt-8">
                <Button href="/contact" size="lg">
                  {service.pricingCta.ctaLabel}
                </Button>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <SectionHeading eyebrow="Intake Questions" heading="Before You Sign On" />
          <FadeInUp delay={0.15} className="mt-14">
            <Accordion items={service.faq} />
          </FadeInUp>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="border-b border-brass/10 py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <SectionHeading eyebrow="Adjacent Files" heading="Related Services" />
            <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related) => {
                const RelatedIcon = SERVICE_ICONS[related.icon];
                return (
                  <StaggerItem key={related.slug}>
                    <Card as={Link} href={`/services/${related.slug}`} className="flex h-full flex-col">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brass/40 text-brass">
                        <RelatedIcon />
                      </span>
                      <h3 className="mt-6 font-display text-xl text-cream">{related.title}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">
                        {related.shortDescription}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-brass">
                        View Dossier
                        <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </Card>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
