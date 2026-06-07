'use client'

import { motion } from 'framer-motion'
import DisplayCards from './DisplayCards'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-accent-blue text-sm">01.</span>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white">About Me</h2>
          <div className="flex-1 h-px bg-white/08 max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            className="space-y-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {[
              `I'm a Full Stack Software Engineer with 3+ years of experience building secure,
              scalable, enterprise-grade applications. I've worked across fintech, academic,
              and corporate environments — from banking systems at Accenture (JPMC engagement)
              to consumer social platforms and SaaS products.`,
              `My stack centers on Java, Spring Boot, and .NET Core on the backend, with strong
              experience in RESTful API design, distributed systems, CI/CD automation, and
              secure SDLC practices. I take end-to-end ownership — from system design to
              production deployment.`,
              `Currently building a consumer social platform at Sharecase while pursuing a
              Master's in Computer Science at Wichita State University.`,
            ].map((text, i) => (
              <motion.p
                key={i}
                custom={i}
                variants={fadeUp}
                className="text-white/70 leading-relaxed text-base"
              >
                {text}
              </motion.p>
            ))}

            {/* Contact quick-links */}
            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://github.com/SambaSivaReddyKoki"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-white/60 hover:text-white text-sm transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
              <a
                href="mailto:sambasivareddykoki@gmail.com"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-white/60 hover:text-white text-sm transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Email
              </a>
            </motion.div>
          </motion.div>

          {/* Display Cards */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center py-8"
          >
            <DisplayCards />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
