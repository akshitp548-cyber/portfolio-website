import { Navigation } from "@/components/navigation"
import { ParticlesBackground } from "@/components/particles-background"
import  {HeroSection}  from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Footer } from "@/components/footer"
import { portfolioData } from "@/lib/data"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <ParticlesBackground />
      <Navigation />
      <HeroSection profile  ={portfolioData.profile} />
      <AboutSection about={portfolioData.about} />
      <SkillsSection skills={portfolioData.skills} />
      <ProjectsSection projects={portfolioData.projects} />
      <ExperienceSection timeline={portfolioData.timeline} />
      <ContactSection contact={portfolioData.contact} />
      <Footer
        name={portfolioData.profile.name}
        socialLinks={portfolioData.profile.socialLinks}
      />
    </main>
  )
}
