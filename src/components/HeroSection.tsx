'use client'

import { motion } from 'framer-motion'
import { SplineScene } from './SplineScene'
import { ShinyButton } from './ui/ShinyButton'

const SPLINE_SCENE = 'https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/8 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-purple/6 rounded-full blur-3xl animate-glow-pulse [animation-delay:1.5s]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center pt-24 pb-16">
        {/* Left: text */}
        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-medium text-white/60 border border-white/08">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <p className="text-white/40 text-sm font-mono tracking-widest uppercase mb-2">Hi, I&apos;m</p>
            <h1 className="font-display font-bold leading-none">
              <span className="block text-5xl lg:text-7xl text-white">Samba Siva</span>
              <span className="block text-5xl lg:text-7xl gradient-text">Koki</span>
            </h1>
          </motion.div>

          {/* Role */}
          <motion.p variants={itemVariants} className="text-lg lg:text-xl text-white/50 font-light max-w-md leading-relaxed">
            Full Stack Software Engineer — building secure, scalable systems with{' '}
            <span className="text-accent-cyan font-medium">Java</span>,{' '}
            <span className="text-accent-cyan font-medium">Spring Boot</span>, and{' '}
            <span className="text-accent-cyan font-medium">.NET</span>.
          </motion.p>

          {/* CTA row */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-blue text-white font-medium text-sm glow-blue cursor-pointer"
            >
              View Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
            <a href="#contact">
              <ShinyButton className="px-6 py-3 glass-card border border-white/10">
                Get in Touch
              </ShinyButton>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-6 pt-4 border-t border-white/08">
            {[
              { value: '3+', label: 'Years Experience' },
              { value: '10+', label: 'Projects Shipped' },
              { value: 'MS CS', label: 'Wichita State Univ.' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-display font-bold gradient-text-blue">{stat.value}</p>
                <p className="text-xs text-white/40 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: 3D Spline scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden glass-card"
        >
          <div className="absolute inset-0 bg-gradient-radial from-accent-blue/5 to-transparent" />
          <SplineScene scene={SPLINE_SCENE} className="w-full h-full" />
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-accent-blue/40 rounded-tl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-accent-blue/40 rounded-br-lg" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/60 tracking-widest uppercase font-mono">Scroll</span>
        <motion.div
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent origin-top"
        />
      </motion.div>
    </section>
  )
}
