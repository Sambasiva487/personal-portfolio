'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: 'Sharecase — Consumer Social Platform',
    category: 'Full Stack',
    description:
      'Leading end-to-end development of a consumer MVP — student/mentor/admin roles, activity feeds, digital resume generation, QR sharing, real-time notifications, and COPPA/GDPR/CCPA-compliant auth.',
    tags: ['Java', 'Spring Boot', 'React', 'REST APIs', 'CI/CD'],
    color: 'blue',
    metrics: ['4 User Roles', 'Live Beta', 'COPPA Compliant'],
    link: 'https://github.com/SambaSivaReddyKoki',
  },
  {
    title: 'Enterprise Banking Transaction System',
    category: 'Backend',
    description:
      'Secure backend simulating real-world banking workflows — layered architecture, ORM mappings, exception handling, optimized DB schemas, and automated CI/CD pipelines for transactional consistency.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'CI/CD', 'REST APIs'],
    color: 'purple',
    metrics: ['Layered Arch', 'CI/CD Automated', 'ORM + Validation'],
    link: 'https://github.com/SambaSivaReddyKoki',
  },
  {
    title: 'Cloud-Based Enterprise App',
    category: 'Backend',
    description:
      'Cloud-ready microservice-style application with secure SDLC, API security, distributed system patterns, and service resiliency built for scalability from day one.',
    tags: ['Spring Boot', 'Azure', 'SQL', 'Microservices'],
    color: 'cyan',
    metrics: ['Cloud-Ready', 'Secure SDLC', 'Microservice Arch'],
    link: 'https://github.com/SambaSivaReddyKoki',
  },
  {
    title: 'CI/CD Automation Framework',
    category: 'DevOps',
    description:
      'Automated workflow system enforcing code quality gates, test coverage, and controlled deployments — reduced manual release effort while maintaining enterprise-grade stability.',
    tags: ['Git', 'GitHub Actions', 'Automated Testing', 'DevOps'],
    color: 'blue',
    metrics: ['Zero Manual Deploy', 'Quality Gates', 'GitHub Actions'],
    link: 'https://github.com/SambaSivaReddyKoki',
  },
  {
    title: 'Freight Forwarder Portfolio App',
    category: 'Full Stack',
    description:
      'Multi-step business portfolio form for freight forwarding — product & service catalog management, progress tracking, and responsive navigation flow.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    color: 'purple',
    metrics: ['Multi-Step Form', 'TypeScript', 'Responsive'],
    link: 'https://github.com/Sambasiva487',
  },
  {
    title: 'Real Estate Portfolio App',
    category: 'Full Stack',
    description:
      'Next.js real estate business portfolio with property listings, service showcase, and inquiry management built with modern App Router patterns.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    color: 'cyan',
    metrics: ['Next.js 14', 'App Router', 'Full UI'],
    link: 'https://github.com/Sambasiva487',
  },
]

const colorMap: Record<string, { border: string; tag: string; badge: string; glow: string }> = {
  blue: {
    border: 'hover:border-accent-blue/30',
    tag: 'bg-accent-blue/10 text-blue-400',
    badge: 'text-accent-blue',
    glow: 'hover:shadow-[0_0_40px_rgba(37,99,235,0.12)]',
  },
  purple: {
    border: 'hover:border-accent-purple/30',
    tag: 'bg-accent-purple/10 text-purple-400',
    badge: 'text-purple-400',
    glow: 'hover:shadow-[0_0_40px_rgba(124,58,237,0.12)]',
  },
  cyan: {
    border: 'hover:border-accent-cyan/30',
    tag: 'bg-accent-cyan/10 text-cyan-400',
    badge: 'text-cyan-400',
    glow: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.12)]',
  },
}

const categories = ['All', 'Full Stack', 'Backend', 'DevOps']

export function ProjectsSection() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-accent-blue text-sm">04.</span>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white">Projects & Work</h2>
          <div className="flex-1 h-px bg-white/08 max-w-xs" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
                filter === cat ? 'bg-accent-blue text-white' : 'glass-card text-white/50 hover:text-white'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const colors = colorMap[project.color]
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className={`glass-card rounded-2xl p-6 flex flex-col gap-4 transition-colors duration-300 ${colors.border} ${colors.glow} cursor-default`}
                >
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <span className={`text-xs font-mono ${colors.badge}`}>{project.category}</span>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/30 hover:text-white/80 transition-colors cursor-pointer"
                        aria-label="View on GitHub"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </a>
                    )}
                  </div>

                  <h3 className="font-display font-semibold text-lg text-white leading-tight">{project.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((m) => (
                      <span key={m} className="text-xs px-2 py-1 rounded-lg bg-white/04 border border-white/06 text-white/50">
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/06">
                    {project.tags.map((tag) => (
                      <span key={tag} className={`text-xs px-2 py-0.5 rounded-md font-mono ${colors.tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
