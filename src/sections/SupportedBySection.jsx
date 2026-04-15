import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'

const supporters = [
  {
    name: 'Social Alpha',
    desc: 'Foundation for Innovation and Social Entrepreneurship',
  },
  {
    name: 'C-CAMP',
    desc: 'Centre for Cellular and Molecular Platforms',
  },
]

const awards = [
  {
    title: 'C-CAMP DIA / Wadhwani Innovation Network',
    desc: 'Cohort member of C-CAMP – Discovery to Innovation Accelerator (DIA), as part of the Wadhwani Foundation backed by Wadhwani Innovation Network – Centre of Excellence programme.',
    color: 'border-l-brand-lime',
  },
  {
    title: 'ELEVATE 2025',
    desc: 'Winners of ELEVATE 2025, Grant in aid scheme by Department of Electronics, Information Technology and Biotechnology, Government of Karnataka.',
    color: 'border-l-brand-cyan',
  },
  {
    title: 'MUFG / Social Alpha Accelerator',
    desc: 'Cohort member of product development program by Mitsubishi UFJ Financial Group (MUFG) and Social Alpha Accelerator.',
    color: 'border-l-amber-400',
  },
  {
    title: 'Ind-Aus Launchpad Program',
    desc: 'Winners: Ind-Aus Launchpad Program conducted by Bangalore Bioinnovation Centre, India and La Trobe University, Australia.',
    color: 'border-l-purple-400',
  },
  {
    title: 'TechTonic – Innovations for Circular Economy',
    desc: 'Techtonic–Innovations for Circular Economy, supported by H&M Foundation, powered by Social Alpha.',
    color: 'border-l-pink-400',
  },
  {
    title: 'Startup India Seed Fund',
    desc: 'Startup India Seed Fund, Government of India.',
    color: 'border-l-green-400',
  },
]

function SupporterCard({ supporter, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass rounded-2xl p-8 group hover:border-brand-lime/20 transition-all duration-500"
    >
      <h4 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-3 group-hover:text-brand-lime transition-colors duration-300">
        {supporter.name}
      </h4>
      <p className="text-text-secondary text-sm sm:text-base">{supporter.desc}</p>
    </motion.div>
  )
}

function AwardCard({ award, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`glass rounded-xl p-6 border-l-4 ${award.color} hover:bg-surface-elevated/50 transition-all duration-300 group cursor-default`}
    >
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-lg bg-surface-elevated shrink-0 mt-1">
          <Award size={18} className="text-brand-lime" />
        </div>
        <div>
          <h4 className="font-heading font-semibold text-text-primary text-base sm:text-lg mb-2 group-hover:text-brand-lime transition-colors">
            {award.title}
          </h4>
          <p className="text-text-secondary text-sm leading-relaxed">{award.desc}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function SupportedBySection() {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-100px' })

  const awardHeadRef = useRef(null)
  const awardHeadInView = useInView(awardHeadRef, { once: true, margin: '-100px' })

  return (
    <section id="supported" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        {/* Supported By */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-brand-lime">
              Supported By
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-brand-lime/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supporters.map((s, i) => (
              <SupporterCard key={s.name} supporter={s} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Awards */}
        <motion.div
          ref={awardHeadRef}
          initial={{ opacity: 0, y: 30 }}
          animate={awardHeadInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-10 mt-20">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-brand-lime">
              Awards
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-brand-lime/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {awards.map((award, i) => (
              <AwardCard key={award.title} award={award} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
