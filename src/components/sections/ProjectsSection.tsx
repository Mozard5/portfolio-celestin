'use client'

import { useState } from 'react'
import type { Project } from '@/types'

const categoryColors: Record<Project['category'], string> = {
  network:  'text-blue-600 dark:text-blue-400   bg-blue-50 dark:bg-blue-950/40   border-blue-200 dark:border-blue-800',
  sysadmin: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800',
  security: 'text-red-600 dark:text-red-400     bg-red-50 dark:bg-red-950/40     border-red-200 dark:border-red-800',
  web:      'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
  other:    'text-slate-600 dark:text-slate-400  bg-slate-50 dark:bg-slate-950/40  border-slate-200 dark:border-slate-700',
}

const categoryLabels: Record<Project['category'], string> = {
  network: 'Réseau', sysadmin: 'Sysadmin', security: 'Sécurité', web: 'Web', other: 'Autre',
}

const categoryEmojis: Record<Project['category'], string> = {
  network: '🌐', sysadmin: '🖥️', security: '🔒', web: '💻', other: '🚀',
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card card-hover group flex flex-col h-full overflow-hidden">
      {/* Color banner */}
      <div className="h-2 bg-gradient-to-r from-brand-600 to-blue-500" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className={`text-xs px-2.5 py-1 rounded-full border font-mono whitespace-nowrap ${categoryColors[project.category]}`}>
              {categoryEmojis[project.category]} {categoryLabels[project.category]}
            </span>
            {project.featured && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 font-mono">
                ⭐ Featured
              </span>
            )}
          </div>
          <span className="text-xs text-slate-400 font-mono whitespace-nowrap flex-shrink-0">
            {new Date(project.date).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}
          </span>
        </div>

        {/* Title & description */}
        <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map(tech => (
            <span key={tech} className="tag text-xs">{tech}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-surface-line">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400
                         hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400
                         hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
              Démo live
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

interface ProjectsSectionProps {
  projects: Project[]
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<Project['category'] | 'all'>('all')

  const categories: { id: Project['category'] | 'all'; label: string }[] = [
    { id: 'all',      label: 'Tous les projets' },
    { id: 'network',  label: '🌐 Réseau' },
    { id: 'sysadmin', label: '🖥️ Sysadmin' },
    { id: 'security', label: '🔒 Sécurité' },
    { id: 'web',      label: '💻 Web' },
  ]

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <section id="projets" className="py-24 bg-slate-50 dark:bg-surface-card">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-subtitle">Portfolio</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Mes <span className="gradient-text">projets</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Des projets académiques et personnels illustrant mes compétences en réseaux,
            administration système et développement.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                filter === cat.id
                  ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/25'
                  : 'bg-white dark:bg-surface-card border-slate-200 dark:border-surface-line text-slate-600 dark:text-slate-400 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <div className="text-4xl mb-4">📂</div>
            <p>Aucun projet dans cette catégorie pour l&apos;instant.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(project => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/celestinsoumaoro"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            Voir tous mes projets sur GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
