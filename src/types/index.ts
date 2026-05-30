// ── Portfolio Types ──────────────────────────────────────────────

export interface Project {
  slug: string
  title: string
  description: string
  longDescription?: string
  technologies: string[]
  githubUrl?: string
  demoUrl?: string
  imageUrl?: string
  date: string
  featured?: boolean
  category: 'network' | 'sysadmin' | 'web' | 'security' | 'other'
}

export interface Certification {
  id: string
  title: string
  issuer: string
  date: string
  expiryDate?: string
  credentialId?: string
  credentialUrl?: string
  imageUrl?: string
  description?: string
}

export interface Skill {
  name: string
  level: number // 0-100
  category: 'network' | 'sysadmin' | 'security' | 'web' | 'tools'
  icon?: string
}

export interface SiteConfig {
  name: string
  title: string
  tagline: string
  bio: string
  email: string
  phone?: string
  location: string
  github: string
  linkedin: string
  whatsapp?: string
  cvUrl?: string
  avatar?: string
}
