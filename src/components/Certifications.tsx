'use client'

import { motion } from 'framer-motion'
import { FaAward } from 'react-icons/fa'
import SectionWrapper from './SectionWrapper'
import { certifications } from '@/data/certifications'

export default function Certifications() {
  return (
    <SectionWrapper
      id="certifications"
      title="Certifications"
      subtitle="Recognized credentials in technology and engineering."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 hover:border-accent/30 transition-colors flex gap-4"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <FaAward className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">{cert.title}</h3>
              <p className="text-slate-400 text-sm">{cert.organization}</p>
              <p className="text-accent/80 text-xs mt-2">{cert.year}</p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-sm hover:underline mt-2 inline-block"
                >
                  View credential
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
