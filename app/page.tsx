import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { WorkSection } from "@/components/sections/work-section"
// import { Skills3DSection } from "@/components/sections/skills-3d-section"
import { AboutSection } from "@/components/sections/about-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <WorkSection />
      {/* <Skills3DSection /> */}
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
