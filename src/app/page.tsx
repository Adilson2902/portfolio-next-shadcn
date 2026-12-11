import { Hero } from "@/components/Hero";
import { HomeJsonLd } from "@/components/JsonLd";
import { ProofRibbon } from "@/components/ProofRibbon";
import Projects from "@/components/Projects";
import { Studio3D } from "@/components/Studio3D";
import TechStack from "@/components/TechStack";
import { Skills } from "@/components/Skills";
import Activity from "@/components/Activity";
import DeliveryVelocity from "@/components/DeliveryVelocity";
import LiveSites from "@/components/LiveSites";
import InsightsPreview from "@/components/InsightsPreview";
import Contact from "@/components/Contact";
import { Resume } from "@/components/Resume";
import { SectionReveal } from "@/components/SectionReveal";

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <Hero />
      <ProofRibbon />
      <SectionReveal>
        <Projects />
      </SectionReveal>
      <SectionReveal delay={40}>
        <Studio3D />
      </SectionReveal>
      <SectionReveal delay={40}>
        <TechStack />
      </SectionReveal>
      <SectionReveal delay={40}>
        <Skills />
      </SectionReveal>
      <SectionReveal delay={40}>
        <Activity />
      </SectionReveal>
      <SectionReveal delay={40}>
        <DeliveryVelocity />
      </SectionReveal>
      <SectionReveal delay={40}>
        <LiveSites />
      </SectionReveal>
      <SectionReveal delay={40}>
        <InsightsPreview />
      </SectionReveal>
      <SectionReveal delay={40}>
        <Contact />
      </SectionReveal>
      <Resume />
    </>
  );
}
