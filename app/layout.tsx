import './globals.css'
import type { Metadata } from 'next'
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/navigation'

export const metadata: Metadata = {
  title: 'Developer Portfolio',
  description: 'A comprehensive developer portfolio showcasing skills, projects, and experience',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="h-full flex flex-col antialiased">
        <ThemeProvider defaultTheme="light" attribute="class">
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
          <footer className="py-6 border-t">
            <div className="container px-4 text-center text-sm text-muted-foreground">
              <p>© {new Date().getFullYear()} Developer Portfolio. All rights reserved.</p>
            </div>
          </footer>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
