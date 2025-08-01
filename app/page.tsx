'use client'

import { HeroSection } from '@/components/hero-section'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import { ExperienceSection } from '@/components/experience-section'

export default function Home() {
  return (
    <div className="min-h-full">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
    </div>
  )
}
