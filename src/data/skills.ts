export interface SkillCategory {
  category: string
  skills: { name: string; level?: number }[]
}

export const skillsData: SkillCategory[] = [
  {
    category: 'Engineering',
    skills: [
      { name: 'Circuit Analysis', level: 85 },
      { name: 'Signal Processing', level: 80 },
      { name: 'Networking Basics', level: 90 },
      { name: 'CCTV Installation', level: 95 },
      { name: 'Electronics Troubleshooting', level: 88 },
    ],
  },
  {
    category: 'Programming',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'JavaScript', level: 82 },
      { name: 'TypeScript', level: 80 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'Git/GitHub', level: 85 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'WordPress', level: 92 },
      { name: 'VS Code', level: 90 },
      { name: 'Cisco Packet Tracer', level: 85 },
      { name: 'Linux', level: 75 },
      { name: 'Google Workspace', level: 90 },
    ],
  },
]
