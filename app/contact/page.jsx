import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import FadeInUp from "@/components/motion/FadeInUp";
import { IconMailOutline, IconPin, IconClock } from "@/components/ui/Icons";
import siteData from "@/data/site.json";
import contactData from "@/data/contact.json";

export const metadata = {
  title: "Contact Us",
  description:
    "Access is by application, not open sign-up. Tell us about your brand and we'll respond within three business days.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactData.eyebrow}
        title={contactData.heading}
        subcopy={contactData.subcopy}
      />

      <section className="pb-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <FadeInUp>
            <ContactForm />
          </FadeInUp>

          <FadeInUp delay={0.15} className="flex flex-col gap-8">
            <div className="hairline-frame rounded-sm bg-midnight-light/40 p-8">
              <h3 className="font-display text-xl text-cream">{contactData.directLine.heading}</h3>
              <p className="mt-2 text-sm text-cream-dim">{contactData.directLine.body}</p>
              <div className="mt-6 flex flex-col gap-4 text-sm">
                <a href={`mailto:${siteData.email}`} className="focus-gold flex items-center gap-3 text-cream hover:text-brass">
                  <IconMailOutline className="h-5 w-5 text-brass" />
                  {siteData.email}
                </a>
                <div className="flex items-start gap-3 text-cream-dim">
                  <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                  <span>
                    {siteData.addressLine1}
                    <br />
                    {siteData.addressLine2}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-cream-dim">
                  <IconClock className="h-5 w-5 shrink-0 text-brass" />
                  <span>{siteData.hours}</span>
                </div>
              </div>
            </div>

            <div className="hairline-frame rounded-sm bg-midnight-light/40 p-8">
              <h3 className="font-display text-xl text-cream">Locations On File</h3>
              <ul className="mt-5 flex flex-col gap-4">
                {contactData.offices.map((office) => (
                  <li key={office.city} className="border-b border-brass/10 pb-4 last:border-0 last:pb-0">
                    <p className="text-sm font-semibold text-cream">{office.city}</p>
                    <p className="mt-1 text-xs text-cream-dim">{office.address}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
