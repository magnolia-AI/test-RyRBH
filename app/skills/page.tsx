import { SkillsSection } from '@/components/skills-section'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

const skillLevels = [
  { skill: 'React/Next.js', level: 95 },
  { skill: 'TypeScript', level: 90 },
  { skill: 'Node.js', level: 85 },
  { skill: 'UI/UX Design', level: 80 },
  { skill: 'Database Design', level: 75 },
  { skill: 'DevOps', level: 70 },
]

export default function SkillsPage() {
  return (
    <div className="min-h-full">
      <section className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Expertise
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Technical Skills
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A detailed overview of my technical abilities and proficiency levels 
            across various technologies and domains.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-16">
            <CardHeader>
              <CardTitle>Proficiency Levels</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {skillLevels.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{item.skill}</span>
                    <span className="text-muted-foreground">{item.level}%</span>
                  </div>
                  <Progress value={item.level} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <SkillsSection />
    </div>
  )
}
