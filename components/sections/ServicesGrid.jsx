import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import { SERVICE_ICONS, IconArrowRight } from "@/components/ui/Icons";
import servicesData from "@/data/services.json";

export default function ServicesGrid() {
  return (
    <section id="services" className="border-b border-brass/10 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="The Services File"
          heading="Eight Disciplines. One Standard."
          body="Every discipline is run by senior operators, not generalists spread thin across a dozen accounts."
        />

        <StaggerContainer className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <StaggerItem key={service.slug}>
                <Card as={Link} href={`/services/${service.slug}`} className="flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brass/40 text-brass">
                      <Icon />
                    </span>
                    <span className="font-display text-xs text-brass/50">{service.dossierNumber}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl text-cream">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">
                    {service.shortDescription}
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
  );
}
