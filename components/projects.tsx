'use client'

import { motion } from 'framer-motion'
import { Github, Folder } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

const projects = [
  {
    title: {
      en: 'Notes Management API + Auth',
      fr: 'API de Gestion de Notes + Auth',
    },
    description: {
      en: 'Secure REST API with JWT authentication, user and admin roles, complete CRUD operations with JPA, Swagger documentation, and unit tests.',
      fr: 'API REST securisee avec authentification JWT, roles utilisateur/admin, CRUD complet avec JPA, documentation Swagger et tests unitaires.',
    },
    technologies: ['Java', 'Spring Boot', 'JWT', 'PostgreSQL', 'Swagger'],
    type: 'Backend',
    github: '#',
    demo: '#',
  },
  {
    title: {
      en: 'NOC - Nurse On Call',
      fr: 'NOC - Nurse On Call',
    },
    description: {
      en: 'Home healthcare platform built with microservices architecture, Eureka service discovery, booking system, and DevOps deployment strategies.',
      fr: 'Plateforme de soins a domicile construite en architecture microservices, decouverte de services Eureka, systeme de reservation et strategies de deploiement DevOps.',
    },
    technologies: ['Spring Boot', 'React.js', 'MariaDB', 'Microservices', 'Eureka'],
    type: 'Full-Stack',
    github: '#',
    demo: '#',
  },
  {
    title: {
      en: 'Nurse Patient Application',
      fr: 'Application Infirmiere-Patient',
    },
    description: {
      en: 'Console application for nurse scheduling and patient reservations with JPA/H2 persistence layer.',
      fr: 'Application console pour la planification des infirmiers et les reservations des patients avec une couche de persistance JPA/H2.',
    },
    technologies: ['Java', 'Spring Data JPA', 'Hibernate', 'H2'],
    type: 'Backend',
    github: '#',
    demo: '#',
  },
  {
    title: {
      en: 'Chronic Disease Detection',
      fr: 'Detection des Maladies Chroniques',
    },
    description: {
      en: 'Machine learning classification model for early detection of chronic diseases using medical data with advanced preprocessing and algorithm comparison.',
      fr: 'Modele de classification en machine learning pour la detection precoce des maladies chroniques a partir de donnees medicales, avec pretraitement avance et comparaison d\'algorithmes.',
    },
    technologies: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas'],
    type: 'Machine Learning',
    github: '#',
    demo: '#',
  },
  {
    title: {
      en: 'Ship Detection - Satellite Imagery',
      fr: 'Detection de Navires - Imagerie Satellite',
    },
    description: {
      en: 'Object detection on satellite images using YOLO with geographic coordinate extraction via GDAL. Real-time processing with CSV/GeoJSON export.',
      fr: 'Detection d\'objets sur images satellites avec YOLO et extraction des coordonnees geographiques via GDAL. Traitement en temps reel avec export CSV/GeoJSON.',
    },
    technologies: ['Python', 'YOLO', 'OpenCV', 'GDAL'],
    type: 'Machine Learning',
    github: '#',
    demo: '#',
  },
  {
    title: {
      en: 'Fake Article Detection',
      fr: 'Detection de Faux Articles',
    },
    description: {
      en: 'True/false classification system for fake news detection using LSTM and RNN with advanced NLP preprocessing (TF-IDF/Word2Vec).',
      fr: 'Systeme de classification vrai/faux pour detecter les fake news avec LSTM et RNN, et pretraitement NLP avance (TF-IDF/Word2Vec).',
    },
    technologies: ['Python', 'LSTM', 'RNN', 'Keras', 'NLP'],
    type: 'Machine Learning',
    github: '#',
    demo: '#',
  },
  {
    title: {
      en: 'Ball Physics Simulation',
      fr: 'Simulation Physique de Balle',
    },
    description: {
      en: 'Realistic physics simulation with collision detection, velocity calculations, and ball dynamics using mathematical algorithms.',
      fr: 'Simulation physique realiste avec detection de collisions, calculs de vitesse et dynamique de balle basee sur des algorithmes mathematiques.',
    },
    technologies: ['Python', 'Physics', 'Algorithms'],
    type: 'Simulation',
    github: 'https://github.com/houdabelhad/ball-physics-simulation',
    demo: '#',
  },
  {
    title: {
      en: 'BatteryShield Linux',
      fr: 'BatteryShield Linux',
    },
    description: {
      en: 'Battery health monitoring and protection utility for Linux systems with real-time status tracking and alerts.',
      fr: 'Utilitaire de surveillance et de protection de batterie pour Linux avec suivi en temps reel et alertes.',
    },
    technologies: ['Python', 'Linux', 'System Monitoring'],
    type: 'Bash Scripting',
    github: 'https://github.com/houdabelhad/BatteryShield-Linux',
    demo: '#',
  },
  {
    title: {
      en: 'Eye Protection Light',
      fr: 'Eye Protection Light',
    },
    description: {
      en: 'Light filter tool for reducing eye strain on Linux displays with automatic brightness and color temperature adjustment.',
      fr: 'Outil de filtrage lumineux pour reduire la fatigue oculaire sur ecrans Linux, avec ajustement automatique de la luminosite et de la temperature de couleur.',
    },
    technologies: ['Shell', 'Linux', 'Display Control'],
    type: 'Bash Scripting',
    github: 'https://github.com/houdabelhad/eye-protection-light',
    demo: '#',
  },
  {
    title: {
      en: 'Linux Voice Launcher',
      fr: 'Linux Voice Launcher',
    },
    description: {
      en: 'A lightweight, custom-built voice assistant designed specifically for Xubuntu/XFCE with natural speech recognition and command execution.',
      fr: 'Assistant vocal leger, concu sur mesure pour Xubuntu/XFCE, avec reconnaissance vocale naturelle et execution de commandes.',
    },
    technologies: ['Python', 'Voice', 'Xubuntu', 'XFCE'],
    type: 'Bash Scripting',
    github: 'https://github.com/houdabelhad/Linux-Voice-Launcher',
    demo: '#',
  },
  {
    title: {
      en: 'Smart Public Lighting IoT',
      fr: 'Eclairage Public Intelligent IoT',
    },
    description: {
      en: 'IoT solution for intelligent public lighting control and management with adaptive brightness and energy optimization.',
      fr: 'Solution IoT de pilotage et gestion intelligente de l\'eclairage public, avec luminosite adaptative et optimisation energetique.',
    },
    technologies: ['Python', 'IoT', 'Arduino', 'Sensors'],
    type: 'IoT',
    github: 'https://github.com/houdabelhad/smart-public-lighting-iot',
    demo: '#',
  },
]

const typeColors = {
  'Backend': '#00ff9d',
  'Full-Stack': '#00d9ff',
  'Machine Learning': '#cc00ff',
  'Simulation': '#ff6b35',
  'Bash Scripting': '#ffd60a',
  'IoT': '#19d3f3',
}

export function Projects() {
  const { locale } = useLanguage()

  const text = {
    en: {
      title: 'Projects',
      code: 'Code',
      typeLabels: {
        Backend: 'Backend',
        'Full-Stack': 'Full-Stack',
        'Machine Learning': 'Machine Learning',
        'Simulation': 'Simulation',
        'Bash Scripting': 'Bash Scripting',
        'IoT': 'IoT',
      },
    },
    fr: {
      title: 'Projets',
      code: 'Code',
      typeLabels: {
        Backend: 'Backend',
        'Full-Stack': 'Full-Stack',
        'Machine Learning': 'Apprentissage automatique',
        'Simulation': 'Simulation',
        'Bash Scripting': 'Script Bash',
        'IoT': 'IoT',
      },
    },
  }
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="projects" className="py-20 section-alt transition-colors duration-300">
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

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <div
                  className="glass p-6 rounded-lg border transition-all duration-300 h-full flex flex-col"
                  style={{
                    borderColor: `${typeColors[project.type as keyof typeof typeColors]}20`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${typeColors[project.type as keyof typeof typeColors]}60`;
                    e.currentTarget.style.boxShadow = `0 0 30px ${typeColors[project.type as keyof typeof typeColors]}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${typeColors[project.type as keyof typeof typeColors]}20`;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Folder
                        className="w-5 h-5"
                        style={{
                          color: typeColors[project.type as keyof typeof typeColors],
                        }}
                      />
                      <h3 className="text-lg font-bold text-[#e0e0e0]">{project.title[locale]}</h3>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div className="mb-3">
                    <span
                      className="text-xs font-bold px-2 py-1 rounded-full border"
                      style={{
                        color: typeColors[project.type as keyof typeof typeColors],
                        backgroundColor: `${typeColors[project.type as keyof typeof typeColors]}10`,
                        borderColor: `${typeColors[project.type as keyof typeof typeColors]}30`,
                      }}
                    >
                      {text[locale].typeLabels[project.type as keyof typeof text.en.typeLabels]}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[#a0a0a0] text-sm mb-4 flex-grow leading-relaxed">{project.description[locale]}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded bg-[#2a2a2a] text-[#00d9ff] border border-[#00d9ff]/30 hover:border-[#00d9ff]/60 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="pt-4 border-t border-[#2a2a2a]">
                    <a
                      href={project.github}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded bg-[#1a1a1a] hover:bg-[#2a2a2a] text-[#00ff9d] hover:text-[#00ff9d] transition-colors text-sm font-medium"
                    >
                      <Github size={16} />
                      {text[locale].code}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
