'use client'

import { motion } from 'framer-motion'
import { Download, Github } from 'lucide-react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/components/language-provider'

export function Hero() {
  const [isTyping, setIsTyping] = useState(false)
  const { locale } = useLanguage()

  const text = {
    en: {
      title: 'Software Engineer & Data Mining Specialist',
      description:
        'Passionate about building scalable backend systems, extracting insights from data, and architecting intelligent solutions. Expertise in Java Spring Boot, Machine Learning, and Big Data technologies.',
      viewProjects: 'View My Projects',
      downloadCv: 'Download CV',
    },
    fr: {
      title: 'Ingenieure Logiciel & Specialiste Data Mining',
      description:
        'Passionnee par la creation de backends scalables, l extraction d insights a partir des donnees et la conception de solutions intelligentes. Expertise en Java Spring Boot, Machine Learning et Big Data.',
      viewProjects: 'Voir Mes Projets',
      downloadCv: 'Telecharger CV',
    },
  }

  useEffect(() => {
    setIsTyping(true)
  }, [])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 section-base transition-colors duration-300"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full bg-gradient-to-br from-[#00ff9d]/5 to-transparent blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full bg-gradient-to-tl from-[#cc00ff]/5 to-transparent blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Terminal Command Line */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-block glass px-6 py-3 rounded-lg border border-[#00ff9d]/20 mb-8">
            <span className="text-[#00ff9d] font-mono text-sm">houda@linux:~$</span>
            <span className="text-[#e0e0e0] font-mono text-sm ml-2">whoami</span>
          </div>
        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative w-48 h-48 sm:w-56 sm:h-56">
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00ff9d] to-[#00d9ff] p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00ff9d]/30 to-[#00d9ff]/30 blur-lg opacity-100"></div>
            
            {/* Actual image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#00ff9d]/50 shadow-lg shadow-[#00ff9d]/30">
              <Image
                src="/1753778624036.jpeg"
                alt="Houda Belhad"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-[#00ff9d]">Houda</span>
            <br />
            <span className="text-[#e0e0e0]">Belhad</span>
          </h1>
        </motion.div>

        {/* Job Title */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-[#00d9ff] mb-4">
            {text[locale].title}
          </h2>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-10"
        >
          <p className="text-lg text-[#a0a0a0] max-w-2xl mx-auto leading-relaxed">
            {text[locale].description}
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-[#00ff9d] text-[#0a0a0a] font-bold rounded-lg hover:shadow-lg hover:shadow-[#00ff9d]/50 hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
          >
            {text[locale].viewProjects}
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="/Houda_Belhad_Resume_EN.pdf"
            download="Houda_Belhad_Resume_EN.pdf"
            className="px-8 py-3 border-2 border-[#00d9ff] text-[#00d9ff] font-bold rounded-lg hover:bg-[#00d9ff]/10 hover:shadow-lg hover:shadow-[#00d9ff]/50 transition-all duration-300 flex items-center gap-2"
          >
            <Download size={18} />
            {text[locale].downloadCv}
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 flex gap-6 justify-center"
        >
          <a
            href="https://github.com/HoudaBelhad"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg glass border border-[#00ff9d]/20 hover:border-[#00ff9d]/50 hover:shadow-lg hover:shadow-[#00ff9d]/20 transition-all duration-300"
          >
            <Github size={24} className="text-[#00ff9d]" />
          </a>
          <a
            href="https://linkedin.com/in/houda-belhad"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg glass border border-[#00d9ff]/20 hover:border-[#00d9ff]/50 hover:shadow-lg hover:shadow-[#00d9ff]/20 transition-all duration-300"
          >
            <svg
              className="w-6 h-6 text-[#00d9ff]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a
            href="mailto:houda.belhad6@gmail.com"
            className="p-3 rounded-lg glass border border-[#cc00ff]/20 hover:border-[#cc00ff]/50 hover:shadow-lg hover:shadow-[#cc00ff]/20 transition-all duration-300"
          >
            <svg
              className="w-6 h-6 text-[#cc00ff]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </a>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg
            className="w-6 h-6 text-[#00ff9d]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
