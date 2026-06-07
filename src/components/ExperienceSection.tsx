'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Full Stack Engineer (Contract)',
    company: 'Sharecase — Consumer Social Platform',
    period: 'Jan 2026 – Present',
    location: 'Remote',
    color: 'blue',
    highlights: [
      'Leading end-to-end MVP development — 4 user roles: Students, Mentors, Supporters, Admins',
      'Built auth, role-based onboarding, feeds, real-time notifications, digital resume + QR sharing',
      'Implemented COPPA/GDPR/CCPA-compliant account security and admin moderation tools',
      'Delivered production-ready codebase and hosting config for live beta launch',
    ],
  },
  {
    role: 'Full Stack Software Engineer',
    company: 'FyndMe',
    period: 'Jun 2025 – Aug 2025',
    location: 'Remote',
    color: 'purple',
    highlights: [
      'Delivered production-grade Java/Spring Boot backend services and RESTful APIs',
      'Built scalable components aligned with distributed system principles',
      'Implemented CI/CD pipelines — automated builds, testing, and deployments',
      'Conducted peer code reviews, improving code quality and security posture',
    ],
  },
  {
    role: 'CAD Student Assistant',
    company: 'Wichita State University',
    period: 'Feb 2025 – May 2025',
    location: 'Wichita, KS',
    color: 'cyan',
    highlights: [
      'Supported software-driven engineering workflows and technical troubleshooting',
      'Maintained institutional software applications ensuring operational stability',
      'Applied CS fundamentals and system design through hands-on academic projects',
    ],
  },
  {
    role: 'Custom Software Engineer — Banking Systems',
    company: 'Accenture (JPMC Engagement)',
    period: '2021 – 2023',
    location: 'Hyderabad, India',
    color: 'blue',
    highlights: [
      'Built and maintained enterprise-scale banking applications in Java and .NET',
      'Designed SQL data models and stored procedures for complex financial datasets',
      'Applied secure coding standards and financial-grade audit/compliance requirements',
      'Executed full SDLC: requirements, design, development, testing, and production support',
    ],
  },
]

const colorMap: Record<string, { dot: string; badge: string; bullet: string; border: string }> = {
  blue: {
    dot: 'bg-accent-blue',
    badge: 'bg-accent-blue/10 text-blue-400 border-accent-blue/20',
    bullet: 'bg-accent-blue',
    border: 'hover:border-accent-blue/25',
  },
  purple: {
    dot: 'bg-accent-purple',
    badge: 'bg-accent-purple/10 text-purple-400 border-accent-purple/20',
    bullet: 'bg-accent-purple',
    border: 'hover:border-accent-purple/25',
  },
  cyan: {
    dot: 'bg-accent-cyan',
    badge: 'bg-accent-cyan/10 text-cyan-400 border-accent-cyan/20',
    bullet: 'bg-accent-cyan',
    border: 'hover:border-accent-cyan/25',
  },
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-accent-blue text-sm">02.</span>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white">Experience</h2>
          <div className="flex-1 h-px bg-white/08 max-w-xs" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/06 hidden md:block" />

          <div className="space-y-6">
            {experiences.map((exp, i) => {
              const colors = colorMap[exp.color]
              return (
                <motion.div
                  key={i}
                  className="relative md:pl-12"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-2.5 top-6 w-3 h-3 rounded-full ${colors.dot} ring-4 ring-bg-primary hidden md:block`} />

                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className={`glass-card rounded-2xl p-6 transition-colors duration-300 ${colors.border}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-display font-semibold text-lg text-white">{exp.role}</h3>
                        <p className="text-sm text-white/50 mt-0.5">{exp.company} · {exp.location}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-mono border ${colors.badge} flex-shrink-0`}>
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {exp.highlights.map((point, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-white/60">
                          <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${colors.bullet}`} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          {/* Education */}
          <motion.div
            className="mt-12 glass-card rounded-2xl p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs text-white/40 uppercase tracking-wider font-mono mb-4">Education</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-display font-semibold text-white">Master of Science — Computer Science</p>
                <p className="text-sm text-accent-blue mt-1">Wichita State University</p>
                <p className="text-xs text-white/40 mt-0.5 font-mono">2023 – 2025</p>
              </div>
              <div>
                <p className="font-display font-semibold text-white">Bachelor of Science — Computer Science</p>
                <p className="text-sm text-accent-purple mt-1">Undergraduate Institution</p>
                <p className="text-xs text-white/40 mt-0.5 font-mono">2017 – 2021</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
