'use client'

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { skillsData } from '@/data/skills'

export default function Skills() {
  return (
    <SectionWrapper
      id="skills"
      title="Skills"
      subtitle="Technical competencies across engineering, programming, and tools."
    >
      <div className="grid md:grid-cols-3 gap-8">
        {skillsData.map((category, catIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
            className="p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 hover:border-accent/30 transition-colors"
          >
            <h3 className="text-xl font-semibold text-accent mb-6">{category.category}</h3>
            <div className="space-y-4">
              {category.skills.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300 text-sm">{skill.name}</span>
                    {skill.level !== undefined && (
                      <span className="text-accent/80 text-sm">{skill.level}%</span>
                    )}
                  </div>
                  <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level ?? 80}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                      className="h-full bg-gradient-to-r from-accent to-primary-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
