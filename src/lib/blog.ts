import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { BlogPost } from '@/types'

const postsDirectory = path.join(process.cwd(), 'content/blog')

function formatDate(date: unknown): string {
  if (!date) return ''
  if (date instanceof Date) return date.toISOString().split('T')[0]
  return String(date)
}

export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) return []
  const fileNames = fs.readdirSync(postsDirectory)
  const posts = fileNames
    .filter((name) => name.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const content = fs.readFileSync(fullPath, 'utf-8')
      const { data, content: mdContent } = matter(content)
      return {
        slug,
        title: data.title || slug,
        date: formatDate(data.date),
        excerpt: data.excerpt || '',
        content: mdContent,
      }
    })
  return posts.sort((a, b) => (b.date > a.date ? 1 : -1))
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(postsDirectory, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const content = fs.readFileSync(filePath, 'utf-8')
  const { data, content: mdContent } = matter(content)
  return {
    slug,
    title: data.title || slug,
    date: formatDate(data.date),
    excerpt: data.excerpt || '',
    content: mdContent,
  }
}
