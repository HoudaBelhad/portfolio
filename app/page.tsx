import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Experience } from '@/components/experience'
import { Projects } from '@/components/projects'
import { Skills } from '@/components/skills'
import { Education } from '@/components/education'
import { Contact } from '@/components/contact'
import { TerminalPalette } from '@/components/terminal-palette'
import { LanguageProvider } from '@/components/language-provider'

export default function Home() {
  return (
    <main className="min-h-screen section-base text-[#e0e0e0] transition-colors duration-300">
      <LanguageProvider>
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
        <TerminalPalette />
      </LanguageProvider>
    </main>
  )
}
