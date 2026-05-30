'use client'

import { useState, useRef, useEffect } from 'react'
import { skills } from '@/lib/data'
import type { Skill } from '@/types'

type Category = 'all' | Skill['category']

const categories: { id: Category; label: string; emoji: string }[] = [
  { id: 'all',      label: 'Toutes',          emoji: '🌟' },
  { id: 'network',  label: 'Réseaux',          emoji: '🌐' },
  { id: 'sysadmin', label: 'Sysadmin',         emoji: '🖥️' },
  { id: 'security', label: 'Sécurité',         emoji: '🔒' },
  { id: 'web',      label: 'Web',              emoji: '💻' },
  { id: 'tools',    label: 'Outils & Cloud',   emoji: '☁️' },
]

const categoryColors: Record<Skill['category'], string> = {
  network:  'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800',
  sysadmin: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800',
  security: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800',
  web:      'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
  tools:    'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
}

function SkillBar({ skill, animate }: { skill: Skill; animate: boolean }) {
  return (
    <div className="card p-5 card-hover group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-0.5 rounded-full border font-mono ${categoryColors[skill.category]}`}>
            {categories.find(c => c.id === skill.category)?.emoji}
          </span>
          <span className="font-medium text-slate-800 dark:text-slate-200 text-sm">{skill.name}</span>
        </div>
        <span className="font-mono text-sm font-semibold text-brand-600 dark:text-brand-400">
          {skill.level}%
        </span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{ width: animate ? `${skill.level}%` : '0%' }}
        />
      </div>
      {/* Level label */}
      <div className="mt-2 flex justify-between">
        <span className="text-xs text-slate-400 font-mono">
          {skill.level >= 80 ? 'Avancé' : skill.level >= 60 ? 'Intermédiaire' : 'Débutant'}
        </span>
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const [active, setActive]       = useState<Category>('all')
  const [animate, setAnimate]     = useState(false)
  const sectionRef                = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'all' ? skills : skills.filter(s => s.category === active)

  return (
    <section id="competences" ref={sectionRef} className="py-24 bg-white dark:bg-surface-dark">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-subtitle">Mon expertise</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Mes <span className="gradient-text">compétences</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Un ensemble de compétences techniques développées à travers la formation académique,
            des projets pratiques et une veille technologique constante.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                active === cat.id
                  ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/25'
                  : 'bg-white dark:bg-surface-card border-slate-200 dark:border-surface-line text-slate-600 dark:text-slate-400 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400'
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => (
            <div
              key={skill.name}
              className="animate-fade-in"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <SkillBar skill={skill} animate={animate} />
            </div>
          ))}
        </div>

        {/* Tech stack icons row */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-surface-line">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-slate-400 mb-8">
            Technologies maîtrisées
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Cisco', 'Linux', 'Windows Server', 'VMware', 'VirtualBox',
              'Wireshark', 'Git', 'Docker', 'AWS', 'Bash', 'Python', 'Next.js'
            ].map(tech => (
              <span key={tech}
                className="px-4 py-2 rounded-lg bg-slate-50 dark:bg-surface-card
                           border border-slate-200 dark:border-surface-line
                           text-sm text-slate-600 dark:text-slate-400
                           font-mono hover:border-brand-400 hover:text-brand-600
                           dark:hover:border-brand-700 dark:hover:text-brand-400
                           transition-all duration-200 cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
