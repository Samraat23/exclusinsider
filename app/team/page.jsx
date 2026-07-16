import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import Card from "@/components/ui/Card";
import VipFrame from "@/components/ui/VipFrame";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import teamData from "@/data/team.json";

export const metadata = {
  title: "Team",
  description:
    "The senior operators behind ExclusInsider — no junior hand-offs, no account managers relaying instructions to someone else's desk.",
};

export default function TeamIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="The Roster"
        title="The Operators Behind The Work"
        subcopy="Every strategist here has run accounts independently for years before joining the firm. This is who actually touches your account."
      />

      <section className="border-b border-brass/10 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamData.map((member) => (
              <StaggerItem key={member.slug}>
                <Card as={Link} href={`/team/${member.slug}`} className="flex h-full flex-col items-center text-center">
                  <VipFrame size="w-20 h-20">{member.initials}</VipFrame>
                  <h2 className="mt-6 font-display text-xl text-cream">{member.name}</h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-brass">{member.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-cream-dim">{member.bio}</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {member.focus.map((f) => (
                      <span key={f} className="rounded-full border border-brass/20 px-3 py-1 text-[11px] text-cream-dim">
                        {f}
                      </span>
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
