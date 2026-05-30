'use client'

import { siteConfig } from '@/lib/data'

const academicPath = [
  { year: '2022 – Présent', degree: 'Licence en Informatique', school: 'Université de Conakry', speciality: 'Réseaux & Télécommunications' },
  { year: '2021 – 2022', degree: 'Baccalauréat Scientifique', school: 'Lycée de Conakry', speciality: 'Série C — Mention Bien' },
]

const interests = [
  { icon: '🌐', label: 'Réseaux Informatiques' },
  { icon: '🖥️', label: 'Administration Système' },
  { icon: '🔒', label: 'Cybersécurité' },
  { icon: '☁️', label: 'Cloud Computing' },
  { icon: '🐧', label: 'Linux Open Source' },
  { icon: '📡', label: 'Infrastructure IT' },
]

const stats = [
  { value: '3+', label: 'Années d\'études' },
  { value: '10+', label: 'Projets réalisés' },
  { value: '5+', label: 'Certifications' },
  { value: '100%', label: 'Motivation' },
]

export default function AboutSection() {
  return (
    <section id="apropos" className="py-24 bg-slate-50 dark:bg-surface-card">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle">Qui suis-je ?</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            À propos de <span className="gradient-text">moi</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio & stats */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {siteConfig.bio}
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Mon approche combine une solide base théorique en protocoles réseaux (TCP/IP, OSPF, BGP, DNS, DHCP)
                avec une expérience pratique en administration de systèmes Linux et Windows Server,
                ainsi qu'en configuration d'équipements Cisco.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="card p-4 text-center">
                  <div className="text-2xl font-display font-bold gradient-text">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</div>
                </div>
              ))}
            </div>

            {/* Interests */}
            <div>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-4">
                Centres d&apos;intérêt
              </h3>
              <div className="flex flex-wrap gap-3">
                {interests.map(({ icon, label }) => (
                  <span key={label} className="flex items-center gap-1.5 px-3 py-2 rounded-xl
                                               bg-white dark:bg-surface-panel
                                               border border-slate-200 dark:border-surface-line
                                               text-sm text-slate-700 dark:text-slate-300
                                               hover:border-brand-300 dark:hover:border-brand-700
                                               transition-colors cursor-default">
                    <span>{icon}</span>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Objective */}
            <div className="card p-5 border-l-4 border-l-brand-500">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                Objectif professionnel
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Intégrer une entreprise innovante en tant qu'ingénieur réseaux ou administrateur système,
                contribuer à la conception et au maintien d'infrastructures IT performantes et sécurisées,
                tout en continuant à me perfectionner dans les nouvelles technologies (Cloud, SDN, DevOps).
              </p>
            </div>
          </div>

          {/* Right: Academic path */}
          <div>
            <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
              <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
              </svg>
              Parcours académique
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-500 to-brand-900/0" />

              <div className="space-y-8">
                {academicPath.map((item, i) => (
                  <div key={i} className="relative pl-12">
                    {/* Dot */}
                    <div className="absolute left-0 w-8 h-8 rounded-full bg-white dark:bg-surface-card border-2 border-brand-500 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                    </div>
                    <div className="card card-hover p-5">
                      <span className="text-xs font-mono text-brand-500 dark:text-brand-400">{item.year}</span>
                      <h4 className="font-display font-semibold text-slate-900 dark:text-white mt-1">{item.degree}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{item.school}</p>
                      <span className="tag mt-3 inline-block">{item.speciality}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact quick info */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard icon="📧" label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
              <InfoCard icon="📍" label="Localisation" value={siteConfig.location} />
              <InfoCard icon="💼" label="LinkedIn" value="celestinsoumaoro" href={siteConfig.linkedin} />
              <InfoCard icon="🐙" label="GitHub" value="celestinsoumaoro" href={siteConfig.github} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoCard({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-slate-400 font-mono">{label}</p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer"
         className="card p-4 card-hover cursor-pointer block">
        {content}
      </a>
    )
  }
  return <div className="card p-4">{content}</div>
}
