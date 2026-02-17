import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Services from '@/components/Services'
import Experience from '@/components/Experience'
import Certifications from '@/components/Certifications'
import BlogPreview from '@/components/BlogPreview'
import Contact from '@/components/Contact'
import { getBlogPosts } from '@/lib/blog'

export default function Home() {
  const posts = getBlogPosts()

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Experience />
      <Certifications />
      <BlogPreview posts={posts} />
      <Contact />
    </>
  )
}
