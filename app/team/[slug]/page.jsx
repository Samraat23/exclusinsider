import { notFound } from "next/navigation";
import Link from "next/link";
import teamData from "@/data/team.json";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import VipFrame from "@/components/ui/VipFrame";
import RevealText from "@/components/motion/RevealText";
import FadeInUp from "@/components/motion/FadeInUp";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import { IconQuote } from "@/components/ui/Icons";
import ContactCta from "@/components/sections/ContactCta";

export function generateStaticParams() {
  return teamData.map((member) => ({ slug: member.slug }));
}

function getMember(slug) {
  return teamData.find((member) => member.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return {};

  return {
    title: member.name,
    description: `${member.name}, ${member.role} at ExclusInsider. ${member.bio}`,
  };
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = getMember(slug);

  if (!member) notFound();

  const others = teamData.filter((m) => m.slug !== member.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-brass/10 py-28">
        <div className="vignette-spotlight" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center lg:px-10">
          <FadeInUp>
            <VipFrame size="w-24 h-24" className="text-2xl">
              {member.initials}
            </VipFrame>
          </FadeInUp>
          <FadeInUp delay={0.1}>
            <Badge className="mt-6">{member.role}</Badge>
          </FadeInUp>
          <RevealText
            as="h1"
            text={member.name}
            className="mt-6 font-display text-4xl sm:text-5xl text-cream text-balance"
          />
          <FadeInUp delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream-dim">
              {member.bio}
            </p>
          </FadeInUp>
          <FadeInUp delay={0.4}>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {member.focus.map((f) => (
                <span key={f} className="rounded-full border border-brass/30 px-4 py-1.5 text-xs uppercase tracking-[0.1em] text-brass">
                  {f}
                </span>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="border-b border-brass/10 py-20">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-10">
          <FadeInUp>
            <IconQuote className="mx-auto h-8 w-8 text-brass/50" />
            <p className="mt-4 font-display text-2xl sm:text-3xl leading-snug text-cream text-balance">
              “{member.quote}”
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">The Rest Of The Roster</span>
          <h2 className="mt-3 font-display text-3xl text-cream">Other Operators</h2>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {others.map((m) => (
              <StaggerItem key={m.slug}>
                <Card as={Link} href={`/team/${m.slug}`} className="flex flex-col items-center text-center">
                  <VipFrame size="w-14 h-14">{m.initials}</VipFrame>
                  <h3 className="mt-4 font-display text-lg text-cream">{m.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.1em] text-brass">{m.role}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 flex justify-center">
            <Button href="/team" variant="outline">
              View Full Roster
            </Button>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
