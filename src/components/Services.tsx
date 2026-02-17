'use client'

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { services } from '@/data/services'

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const Icon = service.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 hover:border-accent/30 transition-colors group"
    >
      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
        <Icon className="w-6 h-6 text-accent" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
      <p className="text-slate-400 text-sm mb-6">{service.description}</p>
      <a
        href="#contact"
        className="inline-flex items-center px-4 py-2 bg-accent/20 text-accent rounded-lg font-medium hover:bg-accent/30 transition-colors"
      >
        Hire Me
      </a>
    </motion.div>
  )
}

export default function Services() {
  return (
    <SectionWrapper
      id="services"
      title="Services"
      subtitle="Professional services I offer for clients and collaborations."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}
