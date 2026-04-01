'use client'

import { useEffect, useState } from 'react'
import { Menu, Sun, Moon, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/language-provider'
import { useTheme } from 'next-themes'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { locale, setLocale } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isLight = mounted && resolvedTheme === 'light'

  const labels = {
    en: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },
    fr: {
      home: 'Accueil',
      about: 'A propos',
      experience: 'Experience',
      projects: 'Projets',
      skills: 'Competences',
      education: 'Formation',
      contact: 'Contact',
    },
  }

  const navLinks = [
    { name: labels[locale].home, href: '#home' },
    { name: labels[locale].about, href: '#about' },
    { name: labels[locale].experience, href: '#experience' },
    { name: labels[locale].projects, href: '#projects' },
    { name: labels[locale].skills, href: '#skills' },
    { name: labels[locale].education, href: '#education' },
    { name: labels[locale].contact, href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 w-full glass backdrop-blur-xl border-b border-[#00ff9d]/10 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Terminal Prompt */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <span className="text-[#00ff9d] font-bold text-sm">houda@portfolio</span>
            <span className="text-[#a0a0a0]">:</span>
            <span className="text-[#00d9ff] font-bold text-sm">~$</span>
            <div className="w-2 h-5 bg-[#00ff9d] ml-1 animate-pulse"></div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(isLight ? 'dark' : 'light')}
              className="mr-2 relative inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass border border-[#00ff9d]/20 hover:border-[#00ff9d]/50 transition-all duration-300"
            >
              <Sun size={14} className={`transition-colors ${isLight ? 'text-[#00d9ff]' : 'text-[#a0a0a0]'}`} />
              <Moon size={14} className={`transition-colors ${!isLight ? 'text-[#00ff9d]' : 'text-[#a0a0a0]'}`} />
            </button>

            <div className="relative mr-2 p-1 rounded-lg glass border border-[#00d9ff]/30 flex items-center">
              <motion.span
                initial={false}
                animate={{ x: locale === 'en' ? 0 : 40 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute top-1 bottom-1 left-1 w-10 rounded-md bg-gradient-to-r from-[#00ff9d]/30 to-[#00d9ff]/30 border border-[#00ff9d]/30"
              />
              <button
                onClick={() => setLocale('en')}
                className={`relative z-10 px-3 py-1.5 text-xs font-bold transition-colors ${locale === 'en' ? 'text-[#00ff9d]' : 'text-[#a0a0a0]'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLocale('fr')}
                className={`relative z-10 px-3 py-1.5 text-xs font-bold transition-colors ${locale === 'fr' ? 'text-[#00ff9d]' : 'text-[#a0a0a0]'}`}
              >
                FR
              </button>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="px-3 py-2 text-sm font-medium text-[#e0e0e0] hover:text-[#00ff9d] transition-colors relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00ff9d] group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 border-t border-[#2a2a2a]"
          >
            <div className="flex flex-col space-y-2 pt-4">
              <div className="px-4 pb-2">
                <button
                  aria-label="Toggle theme"
                  onClick={() => setTheme(isLight ? 'dark' : 'light')}
                  className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass border border-[#00ff9d]/20 hover:border-[#00ff9d]/50 transition-all duration-300"
                >
                  <Sun size={14} className={`transition-colors ${isLight ? 'text-[#00d9ff]' : 'text-[#a0a0a0]'}`} />
                  <Moon size={14} className={`transition-colors ${!isLight ? 'text-[#00ff9d]' : 'text-[#a0a0a0]'}`} />
                </button>
              </div>

              <div className="px-4 pb-2">
                <div className="relative p-1 rounded-lg glass border border-[#00d9ff]/30 flex items-center w-fit">
                  <motion.span
                    initial={false}
                    animate={{ x: locale === 'en' ? 0 : 40 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="absolute top-1 bottom-1 left-1 w-10 rounded-md bg-gradient-to-r from-[#00ff9d]/30 to-[#00d9ff]/30 border border-[#00ff9d]/30"
                  />
                  <button
                    onClick={() => setLocale('en')}
                    className={`relative z-10 px-3 py-1.5 text-xs font-bold transition-colors ${locale === 'en' ? 'text-[#00ff9d]' : 'text-[#a0a0a0]'}`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLocale('fr')}
                    className={`relative z-10 px-3 py-1.5 text-xs font-bold transition-colors ${locale === 'fr' ? 'text-[#00ff9d]' : 'text-[#a0a0a0]'}`}
                  >
                    FR
                  </button>
                </div>
              </div>

              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left px-4 py-2 text-sm font-medium text-[#e0e0e0] hover:text-[#00ff9d] hover:bg-[#1a1a1a] rounded transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
