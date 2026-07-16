import PageHero from "@/components/sections/PageHero";
import Stats from "@/components/sections/Stats";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TeamPreview from "@/components/sections/TeamPreview";
import ContactCta from "@/components/sections/ContactCta";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInUp from "@/components/motion/FadeInUp";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import siteData from "@/data/site.json";

export const metadata = {
  title: "About",
  description:
    "ExclusInsider was built on a referral-only model, senior-only staffing, and a refusal to publish client wins publicly. Here's the case file.",
};

const timeline = [
  { year: "2015", title: "The Firm Opens Quietly", detail: `${siteData.name} is founded on a single premise: agencies over-promise because they're desperate for the next logo. We chose to be selective instead.` },
  { year: "2018", title: "Referral-Only, By Design", detail: "Open intake closes permanently. From this point forward, every new client arrives through an existing relationship — and the retention rate proves the model." },
  { year: "2021", title: "The Roster Expands", detail: "Search, lifecycle marketing, and custom application development join the founding disciplines of design and development, all under senior leadership." },
  { year: "2026", title: "9,412 Clearances And Counting", detail: "Ten years, forty-one industries, and a client list we still won't publish — because our members prefer it that way." },
];

const values = [
  { title: "Discretion As A Deliverable", description: "What happens inside a client relationship stays there. No case-study bragging without explicit permission, no logo-dropping for social proof." },
  { title: "Senior Talent, No Exceptions", description: "Every strategist on our roster has run accounts independently for years before joining. There is no junior bench quietly doing the real work." },
  { title: "Say No Often", description: "We turn down more briefs than we accept. A mismatched client costs both sides more than the retainer is worth." },
  { title: "Numbers Over Narrative", description: "Every report we send matches the dashboard you could pull yourself. If a number looks impressive, it's because it's real." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Case File 001"
        title="Not An Agency. A Standing Advantage."
        subcopy="Most agencies compete for attention. We compete for restraint — fewer clients, deeper work, and a decade of results we've mostly kept to ourselves."
      />

      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="The Record"
            heading="Ten Years, Documented"
            body="A brief timeline of how a referral-only agency ended up managing growth for brands most of the industry has never heard of."
          />

          <div className="relative mt-16 flex flex-col gap-12 border-l border-brass/20 pl-8 sm:pl-12">
            {timeline.map((entry) => (
              <FadeInUp key={entry.year} className="relative">
                <span className="absolute -left-[38px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brass bg-midnight sm:-left-[54px]" />
                <span className="font-display text-2xl text-brass">{entry.year}</span>
                <h3 className="mt-1 font-display text-xl text-cream">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cream-dim">{entry.detail}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="The Code"
            heading="What We Won't Compromise On"
            body="Four operating principles that show up in every engagement, whether the client roster ever finds out or not."
          />

          <StaggerContainer className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((value, i) => (
              <StaggerItem
                key={value.title}
                className="hairline-frame rounded-sm bg-midnight-light/50 p-8"
              >
                <span className="font-display text-xs text-brass/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl text-cream">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream-dim">{value.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <Stats />
      <WhyChooseUs />
      <TeamPreview />
      <ContactCta />
    </>
  );
}
