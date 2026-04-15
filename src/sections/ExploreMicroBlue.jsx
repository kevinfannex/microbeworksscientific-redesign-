import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Table } from 'antd'
import {
  Shield,
  Droplets,
  Leaf,
  Factory,
  FlaskConical,
  Shirt,
  ArrowDown,
  Clock,
  Droplet,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import productImg from '@/assets/microblue-product.png'
import fabricImg from '@/assets/dyed-fabrics.png'

const features = [
  {
    icon: Shield,
    title: 'IP Protected',
    desc: 'Novel powder formulation, shelf stable for 1 year.',
    color: 'text-brand-cyan',
  },
  {
    icon: Droplets,
    title: 'Drop-In',
    desc: 'Directly compatible with existing dyeing infrastructure.',
    color: 'text-brand-lime',
  },
  {
    icon: Leaf,
    title: 'Biodegradable',
    desc: '93% in domestic sewage conditions in 28 days.',
    color: 'text-green-400',
  },
  {
    icon: Factory,
    title: 'Scalable',
    desc: 'Proven in bio-manufacturing.',
    color: 'text-brand-cyan',
  },
  {
    icon: FlaskConical,
    title: 'Ecological Safety',
    desc: 'ZDHC MRSL level 1 certified. GOTS 7.1 compliant.',
    color: 'text-amber-400',
  },
  {
    icon: Shirt,
    title: 'Works on Fabric',
    desc: 'Fastness >4/5.',
    color: 'text-purple-400',
  },
]

const impactData = [
  {
    key: '1',
    icon: <Clock size={18} className="text-text-muted" />,
    parameter: 'Growth time (days)',
    traditional: '274',
    microblue: '5',
    reduction: '98.2%',
  },
  {
    key: '2',
    icon: <Droplet size={18} className="text-text-muted" />,
    parameter: 'Water per KG of pigment (litre)',
    traditional: '100,000',
    microblue: '5',
    reduction: '99.95%',
  },
]

const impactColumns = [
  {
    title: 'Parameter',
    dataIndex: 'parameter',
    key: 'parameter',
    render: (text, record) => (
      <div className="flex items-center gap-2">
        {record.icon}
        <span>{text}</span>
      </div>
    ),
  },
  {
    title: '🌿 Traditional',
    dataIndex: 'traditional',
    key: 'traditional',
    align: 'center',
    render: (text) => <span className="text-text-secondary font-mono text-lg">{text}</span>,
  },
  {
    title: '🔬 MicroBlue',
    dataIndex: 'microblue',
    key: 'microblue',
    align: 'center',
    render: (text) => <span className="text-brand-cyan font-mono text-lg font-bold">{text}</span>,
  },
  {
    title: 'Reduction',
    dataIndex: 'reduction',
    key: 'reduction',
    align: 'center',
    render: (text) => (
      <div className="flex items-center justify-center gap-1">
        <span className="text-brand-lime font-bold text-lg">{text}</span>
        <ArrowDown size={16} className="text-brand-lime" />
      </div>
    ),
  },
]

function FeatureCard({ icon: Icon, title, desc, color, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="glass rounded-2xl p-6 hover:border-brand-lime/20 transition-all duration-500 group cursor-default"
      style={{
        borderColor: 'rgba(255,255,255,0.06)',
      }}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-surface-elevated ${color} group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={24} />
        </div>
        <div>
          <h4 className="font-heading font-semibold text-text-primary text-base mb-1">{title}</h4>
          <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function ExploreMicroBlue() {
  const fabricRef = useRef(null)
  const { scrollYProgress: fabricScroll } = useScroll({
    target: fabricRef,
    offset: ['start end', 'end start'],
  })
  const fabricY = useTransform(fabricScroll, [0, 1], ['0%', '-15%'])

  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' })

  const tableRef = useRef(null)
  const tableInView = useInView(tableRef, { once: true, margin: '-50px' })

  return (
    <section id="microblue" className="relative">
      {/* Heading area */}
      <div className="section-padding max-w-7xl mx-auto">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4">INTRODUCING</Badge>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold mb-6">
            <span className="text-text-primary">MICRO</span>
            <span className="gradient-text-blue">BLUE</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            MicroBlue is our flagship innovation: a biodegradable, IP-protected
            microbial blue dye that serves as a seamless drop-in replacement for
            conventional textile dyeing systems.
          </p>
        </motion.div>

        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-20"
        >
          <div className="relative group">
            <div className="absolute -inset-4 rounded-full bg-brand-cyan/10 blur-2xl group-hover:bg-brand-cyan/20 transition-all duration-700" />
            <img
              src={productImg}
              alt="MicroBlue pigment powder"
              className="relative w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full border-2 border-border-accent group-hover:border-brand-cyan/30 transition-all duration-500"
            />
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>

      {/* Parallax Fabric Image */}
      <div
        ref={fabricRef}
        className="relative h-[50vh] sm:h-[60vh] overflow-hidden"
      >
        <motion.img
          src={fabricImg}
          alt="Fabrics dyed with MicroBlue"
          className="absolute inset-0 w-full h-[130%] object-cover"
          style={{ y: fabricY }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-primary via-transparent to-surface-primary/80" />
      </div>

      {/* Potential Impact */}
      <div className="section-padding max-w-5xl mx-auto">
        <motion.div
          ref={tableRef}
          initial={{ opacity: 0, y: 40 }}
          animate={tableInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-2">
            POTENTIAL IMPACT
          </h3>
          <div className="w-20 h-1 bg-brand-lime rounded-full mb-10" />

          <div className="glass rounded-2xl p-4 sm:p-6 overflow-x-auto">
            <Table
              columns={impactColumns}
              dataSource={impactData}
              pagination={false}
              bordered={false}
              size="middle"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
