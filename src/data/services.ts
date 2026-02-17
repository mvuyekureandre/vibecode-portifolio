import { IconType } from 'react-icons'
import { FaVideo, FaWordpress, FaNetworkWired, FaPython, FaComments } from 'react-icons/fa'

export interface Service {
  id: string
  title: string
  description: string
  icon: IconType
}

export const services: Service[] = [
  {
    id: '1',
    title: 'CCTV Installation & Maintenance',
    description: 'Professional design and installation of surveillance systems for homes and businesses. DVR/NVR setup, network configuration, and ongoing maintenance support.',
    icon: FaVideo,
  },
  {
    id: '2',
    title: 'Website Development (WordPress)',
    description: 'Custom WordPress websites and e-commerce stores. Responsive design, WooCommerce integration, and SEO optimization for your business.',
    icon: FaWordpress,
  },
  {
    id: '3',
    title: 'Basic Network Setup',
    description: 'Home and small business network configuration. Router setup, WiFi optimization, and cable management for reliable connectivity.',
    icon: FaNetworkWired,
  },
  {
    id: '4',
    title: 'Python Automation Scripts',
    description: 'Custom Python scripts to automate repetitive tasks. Data processing, file management, and workflow automation solutions.',
    icon: FaPython,
  },
  {
    id: '5',
    title: 'Tech Consulting',
    description: 'Guidance on technology adoption, system upgrades, and digital transformation. Tailored advice for startups and small businesses.',
    icon: FaComments,
  },
]
