'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '@/components/ui/ThemeProvider'
import { siteConfig } from '@/lib/data'

const navItems = [
  { href: '#accueil',       label: 'Accueil' },
  { href: '#apropos',       label: 'À propos' },
  { href: '#competences',   label: 'Compétences' },
  { href: '#projets',       label: 'Projets' },
  { href: '#certifications',label: 'Certifications' },
  { href: '#contact',       label: 'Contact' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active, setActive]       = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl shadow-sm border-b border-slate-200/50 dark:border-surface-line/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-container">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            href="#accueil"
            className="flex items-center gap-2 group"
            onClick={() => setActive('#accueil')}
          >
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center font-display font-bold text-white text-sm group-hover:bg-brand-500 transition-colors">
              CS
            </div>
            <span className="font-display font-semibold text-slate-900 dark:text-white hidden sm:block">
              Celestin<span className="text-brand-500">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => handleNav(item.href)}
                  className={`nav-link pb-1 ${active === item.href ? 'text-brand-600 dark:text-brand-400 after:w-full' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Changer le thème"
              className="w-9 h-9 rounded-lg flex items-center justify-center
                         text-slate-600 dark:text-slate-400
                         hover:bg-slate-100 dark:hover:bg-surface-panel
                         transition-colors duration-200"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>

            {/* CV Button */}
            <a
              href={siteConfig.cvUrl}
              download
              className="hidden sm:flex btn-primary text-sm py-2 px-4"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M12 15V3M6 9l6 6 6-6M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2"/>
              </svg>
              CV
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center
                         text-slate-600 dark:text-slate-400
                         hover:bg-slate-100 dark:hover:bg-surface-panel transition-colors"
            >
              <div className="flex flex-col gap-1.5 w-5">
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}/>
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 pb-4' : 'max-h-0'}`}>
          <ul className="flex flex-col gap-1 pt-2">
            {navItems.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => handleNav(item.href)}
                  className="block px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300
                             hover:bg-slate-100 dark:hover:bg-surface-panel
                             hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href={siteConfig.cvUrl} download className="btn-primary text-sm w-full justify-center">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 15V3M6 9l6 6 6-6M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2"/>
                </svg>
                Télécharger CV
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
