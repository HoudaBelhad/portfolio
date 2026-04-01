'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/language-provider'

const skillCategories = [
  {
    name: 'Programming Languages',
    color: '#00ff9d',
    skills: ['Java', 'Python', 'SQL', 'Bash', 'JavaScript', 'C'],
  },
  {
    name: 'Backend & Frameworks',
    color: '#00d9ff',
    skills: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'REST APIs', 'JUnit', 'Mockito', 'JWT', 'Hibernate'],
  },
  {
    name: 'Data Mining & ML',
    color: '#cc00ff',
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'NLTK', 'YOLO', 'OpenCV', 'GDAL'],
  },
  {
    name: 'Big Data',
    color: '#ff6600',
    skills: ['Hadoop', 'MapReduce', 'YARN', 'Spark', 'Databricks'],
  },
  {
    name: 'DevOps & Tools',
    color: '#ffcc00',
    skills: ['Docker', 'Docker Compose', 'GitHub Actions', 'Maven', 'Git', 'Linux', 'Bash'],
  },
  {
    name: 'Databases',
    color: '#00ff9d',
    skills: ['PostgreSQL', 'MySQL', 'MariaDB', 'H2'],
  },
]

const softSkills = [
  'Problem-solving',
  'Teamwork',
  'Communication',
  'Time management',
  'Adaptability',
  'Critical thinking',
  'Autonomy',
  'Coordination',
  'Mentoring',
  'Agile collaboration',
  'Decision-making',
]

export function Skills() {
  const { locale } = useLanguage()

  const text = {
    en: {
      title: 'Skills',
      categoryNames: [
        'Programming Languages',
        'Backend & Frameworks',
        'Data Mining & ML',
        'Big Data',
        'DevOps & Tools',
        'Databases',
      ],
      softSkills: 'Soft Skills',
      certifications: 'Certifications',
      softSkillList: softSkills,
    },
    fr: {
      title: 'Competences',
      categoryNames: [
        'Langages de Programmation',
        'Backend et Frameworks',
        'Data Mining et ML',
        'Big Data',
        'DevOps et Outils',
        'Bases de Donnees',
      ],
      softSkills: 'Soft Skills',
      certifications: 'Certifications',
      softSkillList: [
        'Resolution de problemes',
        'Travail en equipe',
        'Communication',
        'Gestion du temps',
        'Adaptabilite',
        'Esprit critique',
        'Autonomie',
        'Coordination',
        'Mentorat',
        'Collaboration Agile',
        'Prise de decision',
      ],
    },
  }
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-20 section-base transition-colors duration-300">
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

          {/* Technical Skills */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass p-6 rounded-lg border transition-all duration-300 hover:border-opacity-100 group"
                style={{
                  borderColor: `${category.color}30`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${category.color}60`;
                  e.currentTarget.style.boxShadow = `0 0 30px ${category.color}15`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = `${category.color}30`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <h3
                  className="text-lg font-bold mb-4 flex items-center gap-2"
                  style={{ color: category.color }}
                >
                  <span>→</span>
                  {text[locale].categoryNames[idx] ?? category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                      style={{
                        backgroundColor: `${category.color}15`,
                        color: category.color,
                        border: `1px solid ${category.color}40`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = `${category.color}30`;
                        e.currentTarget.style.boxShadow = `0 0 15px ${category.color}30`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = `${category.color}15`;
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Soft Skills */}
          <motion.div variants={itemVariants} className="glass p-8 rounded-lg border border-[#00d9ff]/30 hover:border-[#00d9ff]/60 transition-all duration-300">
            <h3 className="text-2xl font-bold text-[#00d9ff] mb-6 flex items-center gap-2">
              <span>→</span>
              {text[locale].softSkills}
            </h3>
            <div className="flex flex-wrap gap-3">
              {text[locale].softSkillList.map((skill, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-[#00d9ff]/15 text-[#00d9ff] border border-[#00d9ff]/40 hover:bg-[#00d9ff]/30 hover:border-[#00d9ff]/70 transition-all duration-300 cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="mt-12 glass p-8 rounded-lg border border-[#cc00ff]/30 hover:border-[#cc00ff]/60 transition-all duration-300">
            <h3 className="text-2xl font-bold text-[#cc00ff] mb-6 flex items-center gap-2">
              <span>→</span>
              {text[locale].certifications}
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                'Cloud Computing Fundamentals - IBM (Dec. 2025)',
                'Databricks Fundamentals - Databricks (Nov. 2025)',
                'Data Analysis with Python - IBM (Mar. 2025)',
                'MapReduce and YARN - IBM (Dec. 2024)',
                'Hadoop 101 - IBM (Dec. 2024)',
                'Big Data 101 - IBM (Dec. 2024)',
                'Intro to Generative AI - Google Cloud (Sept. 2024)',
              ].map((cert, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 5 }}
                  className="flex gap-3 text-[#e0e0e0]"
                >
                  <span className="text-[#cc00ff] mt-1">✓</span>
                  <span>{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
