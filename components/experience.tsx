'use client'

import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

const experiences = [
  {
    company: 'Arimayi',
    role: 'Backend Intern - Assistant Technical Lead',
    period: 'May 2025 - August 2025',
    description: 'Currently developing and supervising the backend of an educational support application using Java and Spring Boot. Organizing sprints using Agile methodology and contributing to technical decisions.',
    achievements: [
      'Developed and supervised backend of educational support application (Java/SpringBoot)',
      'Organized sprints using Agile methodology',
      'Contributed to technical decisions and code reviews',
      'Collaborated with developers for requirements compliance',
    ],
    technologies: ['Java', 'Spring Boot', 'Agile'],
  },
  {
    company: 'NetmarSARL',
    role: 'Network Administrator Intern',
    period: 'April 2023 - June 2023',
    description: 'Integrated IPsec into the GMDSS system ensuring maritime network security and system stability.',
    achievements: [
      'Integrated IPsec into the GMDSS system',
      'Ensured maritime networks security',
      'Maintained critical systems',
    ],
    technologies: ['IPsec', 'Network Security', 'GMDSS'],
  },
  {
    company: 'NetmarSARL',
    role: 'Network Administrator Intern',
    period: 'June 2022 - July 2022',
    description: 'Configured and maintained critical network infrastructure for maritime operations.',
    achievements: [
      'Configured network switches (VTS/MRCC)',
      'Maintained critical systems',
      'Supported maritime operations',
    ],
    technologies: ['Networking', 'Switch Configuration', 'VTS/MRCC'],
  },
]

export function Experience() {
  const { locale } = useLanguage()

  const text = {
    en: {
      title: 'Experience',
      data: experiences,
    },
    fr: {
      title: 'Experience',
      data: [
        {
          ...experiences[0],
          role: 'Stagiaire Backend - Assistante Lead Technique',
          period: 'Mai 2025 - Aout 2025',
          description:
            "Developpement et supervision du backend d une application de soutien educatif en Java et Spring Boot. Organisation des sprints Agile et contribution aux decisions techniques.",
          achievements: [
            'Developpement et supervision du backend de l application educative (Java/Spring Boot)',
            'Organisation des sprints en methodologie Agile',
            'Contribution aux decisions techniques et revues de code',
            'Collaboration avec les developpeurs pour la conformite des exigences',
          ],
        },
        {
          ...experiences[1],
          role: 'Stagiaire Administratrice Reseau',
          period: 'Avril 2023 - Juin 2023',
          description:
            'Integration d IPsec dans le systeme GMDSS afin de garantir la securite du reseau maritime et la stabilite du systeme.',
          achievements: [
            'Integration d IPsec dans le systeme GMDSS',
            'Garantie de la securite des reseaux maritimes',
            'Maintenance des systemes critiques',
          ],
        },
        {
          ...experiences[2],
          role: 'Stagiaire Administratrice Reseau',
          period: 'Juin 2022 - Juillet 2022',
          description:
            'Configuration et maintenance d une infrastructure reseau critique pour les operations maritimes.',
          achievements: [
            'Configuration des switchs reseau (VTS/MRCC)',
            'Maintenance des systemes critiques',
            'Support des operations maritimes',
          ],
        },
      ],
    },
  }
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <section id="experience" className="py-20 section-base transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="visible"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#00ff9d]">$</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#e0e0e0]">{text[locale].title}</h2>
            </div>
            <div className="h-1 w-32 bg-gradient-to-r from-[#00ff9d] to-transparent"></div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00ff9d] via-[#00d9ff] to-[#cc00ff]"></div>

            {/* Experience Items */}
            <div className="space-y-12">
              {text[locale].data.map((exp, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="md:ml-32 relative"
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute -left-36 top-4 w-8 h-8 rounded-full border-4 border-[#0a0a0a] bg-[#00ff9d] shadow-lg shadow-[#00ff9d]/50"></div>

                  {/* Experience Card */}
                  <div className="glass p-8 rounded-lg border border-[#00ff9d]/20 hover:border-[#00ff9d]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#00ff9d]/10">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="w-5 h-5 text-[#00ff9d]" />
                          <h3 className="text-2xl font-bold text-[#e0e0e0]">{exp.role}</h3>
                        </div>
                        <p className="text-lg text-[#00d9ff]">{exp.company}</p>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="text-sm text-[#a0a0a0] mb-4 flex items-center gap-2">
                      <span className="text-[#00ff9d]">→</span>
                      {exp.period}
                    </div>

                    {/* Description */}
                    <p className="text-[#e0e0e0] mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-4 space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex gap-3 text-[#a0a0a0]">
                          <span className="text-[#00d9ff] font-bold mt-1">→</span>
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-sm rounded-full bg-[#00ff9d]/10 text-[#00ff9d] border border-[#00ff9d]/30 hover:border-[#00ff9d]/60 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
