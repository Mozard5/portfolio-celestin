import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Project, Certification } from '@/types'

const PROJECTS_DIR = path.join(process.cwd(), 'content/projects')
const CERTS_DIR = path.join(process.cwd(), 'content/certifications')

// ── Projects ──────────────────────────────────────────────────────
export function getProjects(): Project[] {
  try {
    if (!fs.existsSync(PROJECTS_DIR)) return []
    const files = fs.readdirSync(PROJECTS_DIR).filter(f => f.endsWith('.md'))
    return files
      .map(file => {
        const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf-8')
        const { data } = matter(raw)
        return { slug: file.replace('.md', ''), ...data } as Project
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch {
    return []
  }
}

export function getProject(slug: string): Project | null {
  try {
    const file = path.join(PROJECTS_DIR, `${slug}.md`)
    if (!fs.existsSync(file)) return null
    const raw = fs.readFileSync(file, 'utf-8')
    const { data, content } = matter(raw)
    return { slug, ...data, longDescription: content } as Project
  } catch {
    return null
  }
}

// ── Certifications ────────────────────────────────────────────────
export function getCertifications(): Certification[] {
  try {
    if (!fs.existsSync(CERTS_DIR)) return []
    const files = fs.readdirSync(CERTS_DIR).filter(f => f.endsWith('.md'))
    return files
      .map(file => {
        const raw = fs.readFileSync(path.join(CERTS_DIR, file), 'utf-8')
        const { data } = matter(raw)
        return { id: file.replace('.md', ''), ...data } as Certification
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch {
    return []
  }
}
