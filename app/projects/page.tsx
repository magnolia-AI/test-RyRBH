import { ProjectsSection } from '@/components/projects-section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ProjectsPage() {
  return (
    <div className="min-h-full">
      <section className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Portfolio
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            My Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of my work showcasing my skills in web development, 
            mobile applications, and UI/UX design.
          </p>
        </div>
      </section>

      <ProjectsSection />

      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Have a project in mind?</h2>
          <p className="text-muted-foreground mb-8">
            I'm always interested in new opportunities and challenging projects. 
            Let's discuss how we can work together.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
