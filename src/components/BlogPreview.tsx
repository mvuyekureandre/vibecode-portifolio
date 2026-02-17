'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'
import SectionWrapper from './SectionWrapper'
import type { BlogPost } from '@/types'

interface BlogPreviewProps {
  posts: BlogPost[]
}

export default function BlogPreview({ posts }: BlogPreviewProps) {
  const previewPosts = posts.slice(0, 3)

  return (
    <SectionWrapper
      id="blog"
      title="Blog"
      subtitle="Thoughts on engineering, tech, and building in Africa."
    >
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {previewPosts.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={`/blog/${post.slug}`}
              className="block p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 hover:border-accent/30 transition-colors h-full group"
            >
              <span className="text-xs text-accent font-mono">{post.date}</span>
              <h3 className="text-xl font-semibold text-white mt-2 mb-2 group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm line-clamp-2">{post.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-accent text-sm mt-4 font-medium">
                Read more
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.article>
        ))}
      </div>
      <div className="text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 border border-accent text-accent font-medium rounded-lg hover:bg-accent/10 transition-colors"
        >
          View All Posts
        </Link>
      </div>
    </SectionWrapper>
  )
}
