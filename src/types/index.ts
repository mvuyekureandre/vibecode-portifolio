export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  technologies: string[]
  image: string
  githubUrl: string
  liveUrl: string | null
  category: 'engineering' | 'programming' | 'web' | 'business'
  date: string
}

export type ProjectFilter = 'all' | Project['category']

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
}
