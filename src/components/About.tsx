'use client'

import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function About() {
  const highlights = [
    'Passion for telecom systems and networking',
    'CCTV installation experience for homes and businesses',
    'WordPress website building for clients',
    'Python programming for automation and development',
    'Entrepreneurial mindset with tech ventures',
    'Vision to build impactful tech solutions in Africa',
  ]

  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="Electronics engineer, developer, and tech entrepreneur passionate about building solutions that matter."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <p className="text-slate-300 text-lg leading-relaxed mb-8">
          I&apos;m Andre, an Electronics and Telecommunication Engineering student with a strong
          focus on networking, CCTV installation, Python development, and WordPress development.
          My goal is to attract internships, freelance clients, collaborations, and job
          opportunities while building a reputation for delivering quality tech solutions.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-4 rounded-lg bg-navy-800/50 border border-navy-600/30"
            >
              <span className="text-accent mt-1">▹</span>
              <span className="text-slate-300">{item}</span>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-accent/90 text-center font-medium"
        >
          Building the future of tech in Africa, one solution at a time.
        </motion.p>
      </motion.div>
    </SectionWrapper>
  )
}
