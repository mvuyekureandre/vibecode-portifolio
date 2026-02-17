export interface ExperienceItem {
  id: string
  title: string
  company: string
  location: string
  period: string
  description: string[]
  type: 'work' | 'education' | 'volunteer'
}

export const experience: ExperienceItem[] = [
  {
    id: '1',
    title: 'Electronics & Telecommunication Engineering Student',
    company: 'University',
    location: 'Africa',
    period: '2020 - Present',
    description: [
      'Specializing in networking, signal processing, and telecommunications systems',
      'Completed coursework in circuit analysis, digital electronics, and embedded systems',
      'Active in tech clubs and engineering projects',
    ],
    type: 'education',
  },
  {
    id: '2',
    title: 'CCTV Installation Technician',
    company: 'Freelance / Contract',
    location: 'Remote & On-site',
    period: '2022 - Present',
    description: [
      'Designed and installed CCTV systems for residential and commercial properties',
      'Configured DVR/NVR systems and network integration',
      'Provided maintenance and troubleshooting support',
    ],
    type: 'work',
  },
  {
    id: '3',
    title: 'WordPress Developer',
    company: 'Freelance',
    location: 'Remote',
    period: '2023 - Present',
    description: [
      'Built custom WordPress websites and e-commerce stores',
      'Implemented WooCommerce solutions for small businesses',
      'Custom theme development and plugin integration',
    ],
    type: 'work',
  },
  {
    id: '4',
    title: 'Tech Entrepreneur',
    company: 'Personal Projects',
    location: 'Africa',
    period: '2023 - Present',
    description: [
      'Developing tech solutions to address local challenges',
      'Building scalable digital products for African markets',
      'Exploring IoT and automation for smart solutions',
    ],
    type: 'work',
  },
]
