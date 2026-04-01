'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, X } from 'lucide-react'

const commands = [
  { cmd: 'whoami', output: 'houda - Software Engineer & Data Mining Specialist', href: '#home' },
  { cmd: 'pwd', output: '/home/houda/portfolio', href: '#about' },
  { cmd: 'ls projects/', output: 'Backend | FullStack | MachineLearning | DataMining', href: '#projects' },
  { cmd: 'cat resume.txt', output: 'Expertise: Java, Python, ML, Big Data, DevOps', href: '#experience' },
  { cmd: 'curl contact', output: 'Email: houda.belhad6@gmail.com | Phone: +212 682 991 096', href: '#contact' },
  { cmd: 'grep -i skills', output: 'Spring Boot | TensorFlow | Hadoop | Docker | PostgreSQL', href: '#skills' },
  { cmd: 'echo "Let\'s build something amazing!"', output: '"Let\'s build something amazing!"', href: '#projects' },
]

export function TerminalPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const executeCommand = (index: number) => {
    const command = commands[index]
    const target = document.querySelector(command.href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % commands.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + commands.length) % commands.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      executeCommand(selectedIndex)
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Floating Terminal Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 p-4 rounded-full glass border border-[#00ff9d]/50 hover:border-[#00ff9d] hover:shadow-lg hover:shadow-[#00ff9d]/50 transition-all duration-300 group"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#00ff9d]" />
        ) : (
          <Terminal className="w-6 h-6 text-[#00ff9d] group-hover:text-[#00d9ff]" />
        )}
      </motion.button>

      {/* Terminal Palette Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass rounded-lg border border-[#00ff9d]/30 overflow-hidden shadow-2xl shadow-[#00ff9d]/20"
            >
              {/* Terminal Header */}
              <div className="px-6 py-4 border-b border-[#2a2a2a] bg-[#111111]/80">
                <div className="flex items-center gap-3">
                  <span className="text-[#00ff9d] font-bold">houda@terminal</span>
                  <span className="text-[#a0a0a0]">:</span>
                  <span className="text-[#00d9ff] font-bold">~$</span>
                </div>
              </div>

              {/* Commands List */}
              <div className="max-h-96 overflow-y-auto">
                {commands.map((command, idx) => (
                  <motion.div
                    key={idx}
                    onClick={() => {
                      setSelectedIndex(idx)
                      executeCommand(idx)
                    }}
                    whileHover={{ backgroundColor: '#1a1a1a' }}
                    className={`px-6 py-4 cursor-pointer border-b border-[#2a2a2a] transition-colors ${
                      selectedIndex === idx ? 'bg-[#00ff9d]/10 border-l-4 border-l-[#00ff9d]' : ''
                    }`}
                  >
                    <div className="mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[#00ff9d]">$</span>
                        <code className="text-[#e0e0e0] font-mono">{command.cmd}</code>
                      </div>
                    </div>
                    <div className="ml-6 text-[#00d9ff] text-sm font-mono">
                      {command.output}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-3 border-t border-[#2a2a2a] bg-[#111111]/80 text-sm text-[#a0a0a0]">
                <div className="flex items-center justify-between">
                  <span>↑↓ to navigate • Enter to execute • Esc to close</span>
                  <span className="text-[#00ff9d]">Commands ready</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
