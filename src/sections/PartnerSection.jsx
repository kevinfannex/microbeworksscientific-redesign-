import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import bacteriaImg from '@/assets/bacteria.png'

export default function PartnerSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%'])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [5, -5])

  return (
    <section
      ref={sectionRef}
      id="partner"
      className="section-padding relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface-primary via-brand-deep to-surface-primary opacity-50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, x: -40 }}
            animate={headingInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-brand-lime whitespace-nowrap">
                Join the Microbial Revolution
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-brand-lime/40 to-transparent" />
            </div>

            <h3 className="text-4xl sm:text-5xl font-heading font-light text-text-primary leading-tight mb-8">
              Let's reimagine color<br />
              <span className="font-bold">without costing the planet.</span>
            </h3>

            <div className="glass rounded-2xl p-8 mb-8 border-l-4 border-l-brand-lime">
              <p className="text-text-secondary text-base sm:text-lg mb-6 leading-relaxed">
                If you are a brand, manufacturer, or partner looking to pioneer
                sustainable color, get in touch.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:microbeworks@microbeworksscientific.com"
                  className="flex items-center gap-3 text-text-primary hover:text-brand-lime transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-surface-elevated group-hover:bg-brand-lime/10 transition-colors">
                    <Mail size={18} className="text-brand-lime" />
                  </div>
                  <span className="text-sm sm:text-base">microbeworks@microbeworksscientific.com</span>
                </a>

                <a
                  href="tel:+918971123257"
                  className="flex items-center gap-3 text-text-primary hover:text-brand-lime transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-surface-elevated group-hover:bg-brand-lime/10 transition-colors">
                    <Phone size={18} className="text-brand-lime" />
                  </div>
                  <span className="text-sm sm:text-base">+91 89711 23257</span>
                </a>
              </div>
            </div>

            <Button size="lg" className="w-full sm:w-auto">
              Get in Touch
            </Button>
          </motion.div>

          {/* Right: Parallax Bacteria Image */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            style={{ y: imgY, rotate: imgRotate }}
          >
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-brand-cyan/8 blur-3xl" />
              <div className="absolute -inset-16 rounded-full bg-brand-blue/5 blur-3xl" />
              <img
                src={bacteriaImg}
                alt="Microscopic bacteria illustration"
                className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px] object-contain drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 0 40px rgba(0, 212, 255, 0.15))' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
