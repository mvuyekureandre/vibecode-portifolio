import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'
import { getBlogPosts } from '@/lib/blog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on electronics engineering, CCTV, Python, WordPress, and tech entrepreneurship in Africa.',
}

export default function BlogPage() {
  const posts = getBlogPosts()

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-4">Blog</h1>
        <p className="text-slate-400 mb-12">
          Thoughts on engineering, tech, and building in Africa.
        </p>

        {posts.length === 0 ? (
          <p className="text-slate-400">No posts yet. Check back soon!</p>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 hover:border-accent/30 transition-colors"
              >
                <Link href={`/blog/${post.slug}`} className="block group">
                  <span className="text-xs text-accent font-mono">{post.date}</span>
                  <h2 className="text-2xl font-semibold text-white mt-2 mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-slate-400 mb-4">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-accent font-medium">
                    Read more
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
