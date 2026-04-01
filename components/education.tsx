'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

const education = [
  {
    degree: "Master's - Software Engineering and Business Intelligence",
    school: 'Mohammed V University',
    period: '2024 - Present',
    status: 'In Progress',
    description: 'Advanced studies in software engineering and business intelligence with focus on data mining and analytics.',
  },
  {
    degree: "Bachelor's - Mathematical Sciences and Computer Science",
    school: 'Mohammed V University',
    period: '2023',
    status: 'Completed',
    description: 'Comprehensive education in mathematics, computer science fundamentals, and software development.',
  },
  {
    degree: 'Associate Degree - Networks and Telecommunications',
    school: 'EST Salé',
    period: '2022',
    status: 'Completed',
    description: 'Technical training in network administration, telecommunications, and IT infrastructure.',
  },
]

export function Education() {
  const { locale } = useLanguage()

  const text = {
    en: {
      title: 'Education',
      data: education,
    },
    fr: {
      title: 'Formation',
      data: [
        {
          ...education[0],
          degree: 'Master - Genie Logiciel et Business Intelligence',
          period: '2024 - Present',
          status: 'En cours',
          description:
            'Etudes avancees en genie logiciel et business intelligence avec un focus sur data mining et analytics.',
        },
        {
          ...education[1],
          degree: 'Licence - Sciences Mathematiques et Informatique',
          status: 'Valide',
          description:
            'Formation complete en mathematiques, fondamentaux de l informatique et developpement logiciel.',
        },
        {
          ...education[2],
          degree: 'DUT - Reseaux et Telecommunications',
          status: 'Valide',
          description:
            'Formation technique en administration reseau, telecommunications et infrastructure IT.',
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="education" className="py-20 section-alt transition-colors duration-300">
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

          {/* Education Items */}
          <div className="space-y-6">
            {text[locale].data.map((edu, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                className="group"
              >
                <div className="glass p-8 rounded-lg border border-[#00d9ff]/20 hover:border-[#00d9ff]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#00d9ff]/10">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <GraduationCap className="w-6 h-6 text-[#00ff9d]" />
                        <h3 className="text-2xl font-bold text-[#e0e0e0]">{edu.degree}</h3>
                      </div>
                      <p className="text-lg text-[#00d9ff] font-semibold">{edu.school}</p>
                    </div>
                    <div className="text-right">
                      <div className="inline-block">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-bold ${
                            edu.status === 'Completed'
                              || edu.status === 'Valide'
                              ? 'bg-[#00ff9d]/20 text-[#00ff9d] border border-[#00ff9d]/50'
                              : 'bg-[#cc00ff]/20 text-[#cc00ff] border border-[#cc00ff]/50'
                          }`}
                        >
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Period */}
                  <div className="text-sm text-[#a0a0a0] mb-4 flex items-center gap-2">
                    <span className="text-[#00ff9d]">→</span>
                    {edu.period}
                  </div>

                  {/* Description */}
                  <p className="text-[#e0e0e0] leading-relaxed">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
