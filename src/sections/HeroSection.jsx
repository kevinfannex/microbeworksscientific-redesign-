import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import heroBg from '@/assets/hero-bg.png'

function FloatingParticle({ delay, x, y, size }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: delay % 2 === 0
          ? 'rgba(193, 255, 0, 0.3)'
          : 'rgba(0, 212, 255, 0.3)',
        animation: `particle-float ${6 + delay * 2}s ease-in-out infinite`,
        animationDelay: `${delay * 0.8}s`,
        '--tx': `${(Math.random() - 0.5) * 100}px`,
        '--ty': `${-80 - Math.random() * 60}px`,
        filter: 'blur(1px)',
      }}
    />
  )
}

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <img
          src={heroBg}
          alt="Microbial planet"
          className="w-full h-[120%] object-cover object-center"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-primary via-surface-primary/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-primary/60 via-transparent to-surface-primary" />
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <FloatingParticle
            key={i}
            delay={i}
            x={Math.random() * 100}
            y={20 + Math.random() * 60}
            size={`${3 + Math.random() * 5}px`}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-20 text-center px-4 max-w-4xl"
        style={{ y: textY, opacity }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 tracking-tight"
        >
          <span className="gradient-text">Microbeworks</span>
          <br />
          <span className="text-text-primary">Scientific</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
          className="text-lg sm:text-xl md:text-2xl text-text-secondary font-light tracking-wide"
        >
          Microbial color for a cleaner planet
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12"
        >
          <button
            onClick={() =>
              document.getElementById('microblue')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="group cursor-pointer"
            aria-label="Scroll to explore"
          >
            <ChevronDown
              size={32}
              className="text-brand-lime mx-auto"
              style={{ animation: 'bounce-slow 2s ease-in-out infinite' }}
            />
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
