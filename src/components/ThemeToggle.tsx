'use client'

import { motion } from 'framer-motion'
import { FaMoon, FaSun } from 'react-icons/fa'
import { useTheme } from '@/context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative p-2 rounded-lg bg-navy-700/50 hover:bg-navy-600/50 transition-colors border border-navy-500/30 focus:outline-none focus:ring-2 focus:ring-accent/50"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {theme === 'dark' ? (
          <FaSun className="w-5 h-5 text-amber-400" />
        ) : (
          <FaMoon className="w-5 h-5 text-navy-600" />
        )}
      </motion.div>
    </motion.button>
  )
}
