'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const experiences = [
  {
    company: 'Tech Innovations Inc.',
    position: 'Senior Full Stack Developer',
    period: '2020 - Present',
    description: 'Lead development of scalable web applications serving 100k+ users. Mentored junior developers and established CI/CD processes.',
    achievements: [
      'Reduced application load time by 40% through performance optimization',
      'Implemented microservices architecture serving 500k+ daily requests',
      'Led a team of 5 developers on key product initiatives'
    ]
  },
  {
    company: 'Digital Solutions LLC',
    position: 'Frontend Developer',
    period: '2018 - 2020',
    description: 'Developed responsive web applications using React and modern JavaScript frameworks.',
    achievements: [
      'Built 15+ client websites with 99% client satisfaction rate',
      'Implemented design system used across 10+ projects',
      'Reduced bundle size by 30% improving load times'
    ]
  },
  {
    company: 'WebCraft Studios',
    position: 'Junior Web Developer',
    period: '2016 - 2018',
    description: 'Created and maintained client websites with a focus on responsive design and user experience.',
    achievements: [
      'Developed 20+ responsive websites for various clients',
      'Implemented SEO best practices increasing organic traffic by 50%',
      'Created custom WordPress themes for 10+ clients'
    ]
  }
]

export function ExperienceSection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          My professional journey and the experiences that have shaped my skills.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {experiences.map((experience, index) => (
          <Card key={index} className="mb-6">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle>{experience.position}</CardTitle>
                  <p className="text-lg font-medium">{experience.company}</p>
                </div>
                <Badge variant="secondary" className="mt-2 md:mt-0">
                  {experience.period}
                </Badge>
              </div>
              <p className="text-muted-foreground">{experience.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {experience.achievements.map((achievement, achievementIndex) => (
                  <li key={achievementIndex} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
