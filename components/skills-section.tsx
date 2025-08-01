'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Cloud, 
  Lock,
  Zap,
  Palette
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Globe className="h-5 w-5" />,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Svelte'],
  },
  {
    title: 'Backend Development',
    icon: <Code className="h-5 w-5" />,
    skills: ['Node.js', 'Python', 'Java', 'Express', 'NestJS', 'GraphQL'],
  },
  {
    title: 'Database',
    icon: <Database className="h-5 w-5" />,
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Firebase'],
  },
  {
    title: 'Cloud & DevOps',
    icon: <Cloud className="h-5 w-5" />,
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'Serverless'],
  },
  {
    title: 'Mobile Development',
    icon: <Smartphone className="h-5 w-5" />,
    skills: ['React Native', 'Flutter', 'iOS', 'Android', 'PWA'],
  },
  {
    title: 'UI/UX Design',
    icon: <Palette className="h-5 w-5" />,
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Accessibility'],
  },
]

export function SkillsSection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          I've worked with a range of technologies in the web development world, 
          from front-end to back-end to design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {category.icon}
                {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
