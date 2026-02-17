'use client'

import { motion } from 'framer-motion'

interface SectionWrapperProps {
  id: string
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export default function SectionWrapper({
  id,
  title,
  subtitle,
  children,
  className = '',
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 scroll-mt-20 ${className}`}
      aria-labelledby={title ? `${id}-heading` : undefined}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            {title && (
              <h2
                id={`${id}-heading`}
                className="text-3xl md:text-4xl font-bold text-white mb-4"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
