import HeroSection           from '@/components/sections/HeroSection'
import AboutSection          from '@/components/sections/AboutSection'
import SkillsSection         from '@/components/sections/SkillsSection'
import ProjectsSection       from '@/components/sections/ProjectsSection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ContactSection        from '@/components/sections/ContactSection'
import { getProjects, getCertifications } from '@/lib/content'
import { defaultProjects, defaultCertifications } from '@/lib/data'

export default function Home() {
  // Load from CMS (markdown files), fall back to hardcoded data
  const cmsProjects      = getProjects()
  const cmsCerts         = getCertifications()
  const projects         = cmsProjects.length > 0 ? cmsProjects : defaultProjects
  const certifications   = cmsCerts.length > 0 ? cmsCerts : defaultCertifications

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection projects={projects} />
      <CertificationsSection certifications={certifications} />
      <ContactSection />
    </>
  )
}
