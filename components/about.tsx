'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export function About() {
  const { locale } = useLanguage()

  const text = {
    en: {
      sectionTitle: 'About Me',
      paragraph1:
        "I'm a passionate Software Engineer and Data Mining specialist with a strong foundation in mathematical sciences and computer science. Currently pursuing a Master's degree in Software Engineering and Business Intelligence.",
      paragraph2:
        "My expertise spans across backend development with Spring Boot, machine learning model development, and big data processing. I'm driven by the challenge of solving complex problems and transforming data into actionable insights.",
      paragraph3:
        "Beyond coding, I value teamwork, continuous learning, and clear communication. I thrive in collaborative environments and enjoy mentoring junior developers.",
      contactInfo: 'Contact Info',
      location: 'Temara, Morocco',
      languages: 'Languages',
      languageList: ['English', 'French', 'Arabic'],
    },
    fr: {
      sectionTitle: 'A propos',
      paragraph1:
        'Je suis une ingenieure logicielle et specialiste data mining, avec une base solide en sciences mathematiques et informatique. Je poursuis actuellement un Master en Genie Logiciel et Business Intelligence.',
      paragraph2:
        'Mon expertise couvre le developpement backend avec Spring Boot, le machine learning et le traitement Big Data. Je suis motivee par la resolution de problemes complexes et la transformation des donnees en decisions utiles.',
      paragraph3:
        'Au dela du code, je valorise le travail en equipe, l apprentissage continu et la communication claire. Je m epanouis dans des environnements collaboratifs et j aime accompagner les developpeurs juniors.',
      contactInfo: 'Coordonnees',
      location: 'Temara, Maroc',
      languages: 'Langues',
      languageList: ['Anglais', 'Francais', 'Arabe'],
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
    <section id="about" className="py-20 section-alt transition-colors duration-300">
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
              <h2 className="text-4xl md:text-5xl font-bold text-[#e0e0e0]">{text[locale].sectionTitle}</h2>
            </div>
            <div className="h-1 w-32 bg-gradient-to-r from-[#00ff9d] to-transparent"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About Content */}
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg border border-[#00ff9d]/20 hover:border-[#00ff9d]/40 transition-all duration-300">
              <div className="space-y-6">
                <div>
                  <p className="text-lg text-[#e0e0e0] leading-relaxed">
                    {text[locale].paragraph1}
                  </p>
                </div>

                <div>
                  <p className="text-lg text-[#a0a0a0] leading-relaxed">
                    {text[locale].paragraph2}
                  </p>
                </div>

                <div>
                  <p className="text-lg text-[#a0a0a0] leading-relaxed">
                    {text[locale].paragraph3}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Info Card */}
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              {/* Contact Info */}
              <div className="glass p-8 rounded-lg border border-[#00d9ff]/20 hover:border-[#00d9ff]/40 transition-all duration-300">
                <h3 className="text-2xl font-bold text-[#00d9ff] mb-6 flex items-center gap-2">
                  <span>{text[locale].contactInfo}</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#00ff9d]" />
                    <a href="mailto:houda.belhad6@gmail.com" className="text-[#e0e0e0] hover:text-[#00ff9d] transition-colors">
                      houda.belhad6@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#00ff9d]" />
                    <a href="tel:+212682991096" className="text-[#e0e0e0] hover:text-[#00ff9d] transition-colors">
                      +212 682 991 096
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#00ff9d]" />
                    <span className="text-[#e0e0e0]">{text[locale].location}</span>
                  </div>
                </div>
              </div>

              {/* Language Skills */}
              <div className="glass p-8 rounded-lg border border-[#cc00ff]/20 hover:border-[#cc00ff]/40 transition-all duration-300">
                <h3 className="text-2xl font-bold text-[#cc00ff] mb-6">{text[locale].languages}</h3>
                <div className="space-y-3">
                  {text[locale].languageList.map((lang, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-[#e0e0e0]">{lang}</span>
                      <div className="flex-1 h-2 bg-[#2a2a2a] rounded-full overflow-hidden ml-4">
                        <div
                          className="h-full bg-gradient-to-r from-[#cc00ff] to-[#00d9ff]"
                          style={{ width: '100%' }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
