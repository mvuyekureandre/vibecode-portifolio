export interface Certification {
  id: string
  title: string
  organization: string
  year: string
  url?: string
}

export const certifications: Certification[] = [
  {
    id: '1',
    title: 'Introduction to Python Programming',
    organization: 'Coursera / Microsoft',
    year: '2023',
    url: 'https://coursera.org',
  },
  {
    id: '2',
    title: 'Networking Fundamentals',
    organization: 'Cisco Networking Academy',
    year: '2023',
    url: 'https://netacad.com',
  },
  {
    id: '3',
    title: 'WordPress Website Development',
    organization: 'LinkedIn Learning',
    year: '2023',
    url: 'https://linkedin.com/learning',
  },
  {
    id: '4',
    title: 'Electronics Engineering Fundamentals',
    organization: 'University Program',
    year: '2022',
  },
  {
    id: '5',
    title: 'CCTV Installation & Configuration',
    organization: 'Professional Training',
    year: '2022',
  },
]
