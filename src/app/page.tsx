import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/hero/Hero";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { TimelineSection } from "@/components/timeline/TimelineSection";
import { CertificatesSection } from "@/components/certificates/CertificatesSection";
import { Footer } from "@/components/footer/Footer";
import { CustomCursor } from "@/components/CustomCursor";

import { GradientBleed } from "@/components/GradientBleed";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <Hero />
        
        <div className="relative">
          <GradientBleed position="top" colorVariant="teal" className="opacity-60" />
          <ProjectsSection />
        </div>
        
        <div className="relative">
          <GradientBleed position="center" colorVariant="mixed" className="opacity-40" />
          <SkillsSection />
        </div>
        
        <div className="relative">
          <GradientBleed position="bottom" colorVariant="mark" className="opacity-50" />
          <TimelineSection />
        </div>
        
        <CertificatesSection />
        <Footer />
      </main>
      <CustomCursor />
    </>
  );
}
