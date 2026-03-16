import { Github, Linkedin, Mail} from 'lucide-react'

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
] as const

export const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/tanvi1107', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/tanvi-bhatt-120b53321', icon: Linkedin },
  { name: 'Email', href: 'mailto:tanvi19062005@gamil.com', icon: Mail }
] as const
