'use client'

import { useEffect, useState } from 'react'
import { siteConfig } from '@/lib/data'

const roles = [
  'Étudiant en Informatique',
  'Passionné des Réseaux',
  'Administrateur Système',
  'Futur Ingénieur IT',
]

function TypeWriter({ words }: { words: string[] }) {
  const [idx, setIdx]     = useState(0)
  const [text, setText]   = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[idx % words.length]
    const speed = deleting ? 40 : 80
    const pauseEnd = !deleting && text === word ? 2000 : 0
    const pauseEmpty = deleting && text === '' ? 300 : 0

    const timeout = setTimeout(() => {
      if (pauseEnd > 0) { setDeleting(true); return }
      if (pauseEmpty > 0) { setDeleting(false); setIdx(i => i + 1); return }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, pauseEnd || pauseEmpty || speed)

    return () => clearTimeout(timeout)
  }, [text, deleting, idx, words])

  return (
    <span className="gradient-text">
      {text}
      <span className="animate-blink text-brand-500">|</span>
    </span>
  )
}

export default function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-dark bg-grid-light bg-grid bg-white dark:bg-surface-dark" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-noise opacity-50" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-600/10 dark:bg-brand-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      <div className="relative section-container py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                            bg-brand-50 dark:bg-brand-950/50 border border-brand-200 dark:border-brand-800
                            text-brand-700 dark:text-brand-300 text-sm font-mono">
              <span className="glow-dot" />
              Disponible pour stage & alternance
            </div>

            {/* Title */}
            <div>
              <p className="section-subtitle mb-2">Bonjour, je suis</p>
              <h1 className="section-title text-slate-900 dark:text-white leading-tight">
                Celestin<br />
                <span className="gradient-text">Soumaoro</span>
              </h1>
            </div>

            {/* Typewriter */}
            <div className="h-8 flex items-center">
              <p className="text-xl md:text-2xl font-display font-medium">
                <TypeWriter words={roles} />
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg text-balance">
              Passionné par les réseaux informatiques, l&apos;administration système et les IT,
              je construis des solutions robustes et sécurisées pour les infrastructures numériques.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <svg className="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              {siteConfig.location}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a href={siteConfig.cvUrl} download className="btn-primary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 15V3M6 9l6 6 6-6M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2"/>
                </svg>
                Télécharger CV
              </a>
              <a href="#projets" className="btn-secondary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                </svg>
                Voir mes projets
              </a>
              <a href="#contact" className="btn-secondary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Contact
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Retrouvez-moi</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-surface-line" />
              <div className="flex gap-3">
                <SocialLink href={siteConfig.github} label="GitHub">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                </SocialLink>
                <SocialLink href={siteConfig.linkedin} label="LinkedIn">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </SocialLink>
              </div>
            </div>
          </div>

          {/* Visual / Avatar */}
          <div className="flex justify-center lg:justify-end animate-fade-in animate-delay-300">
            <div className="relative">
              {/* Ring animations */}
              <div className="absolute inset-0 rounded-full border-2 border-brand-400/30 animate-pulse scale-110" />
              <div className="absolute inset-0 rounded-full border border-brand-500/20 animate-pulse scale-125" style={{ animationDelay: '0.5s' }} />

              {/* Avatar container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden
                              border-4 border-brand-500/50 dark:border-brand-400/30
                              shadow-2xl shadow-brand-500/20 animate-pulse-glow">
                {/* Placeholder avatar with initials */}
                <div className="w-full h-full bg-gradient-to-br from-brand-900 via-brand-700 to-blue-900
                                flex items-center justify-center">
                  <span className="font-display text-7xl font-bold text-white/90">CS</span>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -bottom-4 -left-4 card px-4 py-3 animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-brand-600 dark:text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Spécialité</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Réseaux IT</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 card px-4 py-3 animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <span className="text-green-500 text-lg">✓</span>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Statut</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Disponible</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-slate-400 font-mono">Scroll</span>
          <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="M19 9l-7 7-7-7"/>
          </svg>
        </div>
      </div>
    </section>
  )
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-lg flex items-center justify-center
                 bg-slate-100 dark:bg-surface-panel
                 text-slate-600 dark:text-slate-400
                 hover:bg-brand-100 dark:hover:bg-brand-900/30
                 hover:text-brand-600 dark:hover:text-brand-400
                 transition-all duration-200 hover:-translate-y-0.5"
    >
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        {children}
      </svg>
    </a>
  )
}
