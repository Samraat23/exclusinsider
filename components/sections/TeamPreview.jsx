import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import VipFrame from "@/components/ui/VipFrame";
import StaggerContainer, { StaggerItem } from "@/components/motion/StaggerContainer";
import homeData from "@/data/home.json";
import teamData from "@/data/team.json";

export default function TeamPreview() {
  const { teamPreview } = homeData;
  const featured = teamData.slice(0, 4);

  return (
    <section className="border-b border-brass/10 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow={teamPreview.eyebrow} heading={teamPreview.heading} />

        <StaggerContainer className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((member) => (
            <StaggerItem key={member.slug}>
              <Card as={Link} href={`/team/${member.slug}`} className="flex flex-col items-center text-center">
                <VipFrame size="w-16 h-16">{member.initials}</VipFrame>
                <h3 className="mt-5 font-display text-lg text-cream">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-brass">{member.role}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex justify-center">
          <Button href="/team" variant="outline">
            Meet The Full Roster
          </Button>
        </div>
      </div>
    </section>
  );
}
