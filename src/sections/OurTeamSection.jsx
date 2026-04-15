import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { LinkedinIcon as Linkedin } from '@/components/icons/LinkedinIcon'

const teamMembers = [
  {
    name: 'Ms. Suchitha Raghunathan',
    role: 'CEO and co-founder',
    credentials: ['MSc Life Sciences', '7+ years at NCBS-TIFR'],
    linkedin: '#',
    gradient: 'from-brand-lime/20 to-brand-cyan/20',
    borderColor: 'hover:border-brand-lime/40',
  },
  {
    name: 'Dr. Anjana Badrinarayanan',
    role: 'Scientific advisor and co-founder',
    credentials: [
      'Associate Professor, NCBS-TIFR',
      'Post-doc MIT | PhD University of Oxford',
    ],
    linkedin: '#',
    gradient: 'from-brand-cyan/20 to-brand-blue/20',
    borderColor: 'hover:border-brand-cyan/40',
  },
]

function TeamCard({ member, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -60 : 60,
      }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: 'easeOut' }}
      className={`group glass rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8 transition-all duration-500 ${member.borderColor}`}
    >
      {/* Photo placeholder */}
      <div className="relative shrink-0">
        <div className={`absolute -inset-3 rounded-full bg-gradient-to-br ${member.gradient} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-surface-elevated border-2 border-border-accent group-hover:border-brand-lime/30 transition-all duration-500 overflow-hidden flex items-center justify-center">
          <div className="text-5xl font-heading font-bold text-text-muted">
            {member.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="text-center sm:text-left">
        <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
            {member.name}
          </h3>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-cyan hover:text-brand-lime transition-colors"
            aria-label={`${member.name} LinkedIn`}
          >
            <Linkedin size={20} />
          </a>
        </div>
        <p className="text-brand-lime font-medium text-lg mb-4">{member.role}</p>
        <div className="space-y-1">
          {member.credentials.map((cred, i) => (
            <p key={i} className="text-text-secondary text-sm sm:text-base">
              {cred}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function OurTeamSection() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' })

  return (
    <section id="team" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-brand-lime">
              Our Team
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-brand-lime/40 to-transparent" />
          </div>
          <h3 className="text-4xl sm:text-5xl font-heading font-light text-text-primary leading-tight">
            Led by scientists.<br />
            <span className="font-bold">Built for scale.</span>
          </h3>
        </motion.div>

        {/* Team Cards */}
        <div className="space-y-8">
          {teamMembers.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
