'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import SectionWrapper from './SectionWrapper'
import projectsData from '@/data/projects.json'
import type { Project, ProjectFilter } from '@/types'

const filters: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'programming', label: 'Programming' },
  { value: 'web', label: 'Web Development' },
  { value: 'business', label: 'Business' },
]

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const projects = useMemo(() => {
    const data = projectsData as Project[]
    if (filter === 'all') return data
    return data.filter((p) => p.category === filter)
  }, [filter])

  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      subtitle="A selection of my work across engineering, programming, and web development."
    >
      <div className="mb-12">
        <div className="flex flex-wrap gap-2 justify-center">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f.value
                  ? 'bg-accent text-navy-900'
                  : 'bg-navy-800/50 text-slate-400 hover:text-accent border border-navy-600/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-xl overflow-hidden bg-navy-800/50 border border-navy-600/30 hover:border-accent/30 transition-colors"
            >
              <div className="h-48 bg-gradient-to-br from-navy-700 to-navy-800 flex items-center justify-center relative overflow-hidden">
                <span className="text-6xl font-bold text-accent/20 group-hover:text-accent/30 transition-colors">
                  {project.title.charAt(0)}
                </span>
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <span className="text-xs text-accent font-mono uppercase">
                  {project.category} · {project.date}
                </span>
                <h3 className="text-xl font-semibold text-white mt-2 mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-navy-700 rounded text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-accent hover:text-accent/80 text-sm"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <FaGithub size={18} />
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-accent hover:text-accent/80 text-sm"
                      aria-label={`View live ${project.title}`}
                    >
                      <FaExternalLinkAlt size={16} />
                      Live
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-2 text-accent hover:text-accent/80 text-sm"
                  >
                    Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-xl bg-navy-800 border border-navy-600 p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg"
                  aria-label="Close modal"
                >
                  <FaTimes size={24} />
                </button>
              </div>
              <p className="text-slate-300 mb-4">
                {selectedProject.longDescription ?? selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm bg-accent/20 text-accent rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-navy-900 rounded-lg font-medium hover:bg-accent/90"
                >
                  <FaGithub /> GitHub
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-accent text-accent rounded-lg font-medium hover:bg-accent/10"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
