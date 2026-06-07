'use client'

import { motion } from 'framer-motion'

const skillGroups = [
  {
    category: 'Backend',
    color: 'blue',
    skills: [
      { name: 'Java / Spring Boot', level: 90 },
      { name: 'C# / .NET Core', level: 85 },
      { name: 'RESTful APIs', level: 92 },
      { name: 'Distributed Systems', level: 80 },
      { name: 'Secure SDLC', level: 85 },
    ],
  },
  {
    category: 'Frontend & Data',
    color: 'purple',
    skills: [
      { name: 'React / Next.js', level: 80 },
      { name: 'TypeScript', level: 78 },
      { name: 'MySQL / PostgreSQL', level: 88 },
      { name: 'SQL Server', level: 85 },
      { name: 'Query Optimization', level: 82 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    color: 'cyan',
    skills: [
      { name: 'CI/CD (GitHub Actions)', level: 83 },
      { name: 'Azure Fundamentals', level: 75 },
      { name: 'Git / Version Control', level: 92 },
      { name: 'Agile / Scrum', level: 88 },
      { name: 'Docker (Basics)', level: 70 },
    ],
  },
]

const colorMap: Record<string, { bar: string; glow: string; badge: string }> = {
  blue: {
    bar: 'bg-accent-blue',
    glow: 'shadow-[0_0_12px_rgba(37,99,235,0.4)]',
    badge: 'bg-accent-blue/10 text-blue-400 border-accent-blue/20',
  },
  purple: {
    bar: 'bg-accent-purple',
    glow: 'shadow-[0_0_12px_rgba(124,58,237,0.4)]',
    badge: 'bg-accent-purple/10 text-purple-400 border-accent-purple/20',
  },
  cyan: {
    bar: 'bg-accent-cyan',
    glow: 'shadow-[0_0_12px_rgba(6,182,212,0.4)]',
    badge: 'bg-accent-cyan/10 text-cyan-400 border-accent-cyan/20',
  },
}

const techStack = [
  'Java', 'Spring Boot', 'C#', '.NET Core', 'ASP.NET Core', 'Blazor',
  'React', 'Next.js', 'TypeScript', 'MySQL', 'PostgreSQL', 'SQL Server',
  'GitHub Actions', 'Azure DevOps', 'Git', 'Hibernate / JPA', 'REST APIs',
  'Microservices', 'Agile / Scrum', 'JIRA',
]

function SkillBar({ name, level, color, index }: { name: string; level: number; color: string; index: number }) {
  const colors = colorMap[color]
  return (
    <motion.div
      className="space-y-1.5"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
    >
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">{name}</span>
        <span className="text-xs font-mono text-white/40">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/06 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${colors.bar} ${colors.glow}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: index * 0.07 + 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-accent-blue text-sm">03.</span>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white">Skills</h2>
          <div className="flex-1 h-px bg-white/08 max-w-xs" />
        </motion.div>

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skillGroups.map((group, gi) => {
            const colors = colorMap[group.color]
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: gi * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-2xl p-6 space-y-5"
              >
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border ${colors.badge}`}>
                    {group.category}
                  </span>
                </div>
                <div className="space-y-4">
                  {group.skills.map((skill, si) => (
                    <SkillBar key={skill.name} {...skill} color={group.color} index={si} />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Tech badges */}
        <motion.div
          className="glass-card rounded-2xl p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs text-white/40 uppercase tracking-wider font-mono mb-4">Tools & Technologies</p>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={{ scale: 1.08, transition: { duration: 0.15 } }}
                className="px-3 py-1.5 rounded-lg bg-white/04 border border-white/08 text-sm text-white/60 hover:text-white hover:border-white/16 transition-colors duration-200 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
