'use client'

import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'
import SectionWrapper from './SectionWrapper'
import { experience } from '@/data/experience'

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      title="Experience"
      subtitle="My professional journey in engineering and tech."
    >
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-navy-600" />
          <div className="space-y-8">
            {experience.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16"
              >
                <div className="absolute left-4 w-4 h-4 rounded-full bg-accent border-4 border-navy-900" />
                <div className="p-6 rounded-xl bg-navy-800/50 border border-navy-600/30">
                  <div className="flex items-center gap-2 mb-2">
                    {item.type === 'work' ? (
                      <FaBriefcase className="text-accent w-4 h-4" />
                    ) : (
                      <FaGraduationCap className="text-accent w-4 h-4" />
                    )}
                    <span className="text-xs text-accent font-mono uppercase">{item.type}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-accent/90 text-sm">
                    {item.company} · {item.location}
                  </p>
                  <p className="text-slate-500 text-sm mb-4">{item.period}</p>
                  <ul className="space-y-2">
                    {item.description.map((desc, j) => (
                      <li key={j} className="text-slate-400 text-sm flex gap-2">
                        <span className="text-accent">•</span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
