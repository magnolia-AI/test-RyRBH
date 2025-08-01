import { ContactForm } from '@/components/contact-form'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'

const contactMethods = [
  {
    icon: <Mail className="h-5 w-5" />,
    title: 'Email',
    value: 'hello@example.com',
    action: 'mailto:hello@example.com',
  },
  {
    icon: <Phone className="h-5 w-5" />,
    title: 'Phone',
    value: '+1 (555) 123-4567',
    action: 'tel:+15551234567',
  },
  {
    icon: <MapPin className="h-5 w-5" />,
    title: 'Location',
    value: 'San Francisco, CA',
    action: '#',
  },
]

const socialLinks = [
  {
    icon: <Github className="h-5 w-5" />,
    name: 'GitHub',
    url: 'https://github.com',
  },
  {
    icon: <Linkedin className="h-5 w-5" />,
    name: 'LinkedIn',
    url: 'https://linkedin.com',
  },
  {
    icon: <Twitter className="h-5 w-5" />,
    name: 'Twitter',
    url: 'https://twitter.com',
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-full">
      <section className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Get In Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Let's Work Together
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to discuss potential opportunities? 
            Feel free to reach out using any of the methods below.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Send me a message</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="mt-1 text-primary">
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{method.title}</h3>
                      <p className="text-muted-foreground">{method.value}</p>
                      {method.action !== '#' && (
                        <Button variant="link" className="p-0 h-auto" asChild>
                          <Link href={method.action}>Contact now</Link>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Connect With Me</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social, index) => (
                    <Button key={index} variant="outline" size="icon" asChild>
                      <Link href={social.url} target="_blank" rel="noopener noreferrer">
                        {social.icon}
                        <span className="sr-only">{social.name}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
