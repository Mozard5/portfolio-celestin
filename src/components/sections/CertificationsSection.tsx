import type { Certification } from '@/types'

function CertCard({ cert }: { cert: Certification }) {
  return (
    <div className="card card-hover group p-6 flex gap-5">
      {/* Icon */}
      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-brand-600 to-blue-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"/>
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
            {cert.title}
          </h3>
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
            {new Date(cert.date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
          </span>
        </div>

        <p className="text-sm text-brand-600 dark:text-brand-400 font-medium mt-0.5">{cert.issuer}</p>

        {cert.description && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            {cert.description}
          </p>
        )}

        <div className="flex items-center gap-3 mt-3">
          {cert.credentialId && (
            <span className="text-xs font-mono text-slate-400">
              ID: {cert.credentialId}
            </span>
          )}
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-brand-600 dark:text-brand-400
                         hover:underline font-medium"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
              Voir le credential
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

interface CertificationsSectionProps {
  certifications: Certification[]
}

export default function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section id="certifications" className="py-24 bg-white dark:bg-surface-dark">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-subtitle">Formations & diplômes</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Mes <span className="gradient-text">certifications</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Certifications obtenues pour valider et renforcer mes compétences techniques
            dans le domaine des réseaux et des systèmes d'information.
          </p>
        </div>

        {certifications.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <div className="text-4xl mb-4">🎓</div>
            <p>Les certifications seront bientôt ajoutées.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {certifications.map(cert => (
              <CertCard key={cert.id} cert={cert} />
            ))}
          </div>
        )}

        {/* Learning in progress */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-6 text-center flex items-center justify-center gap-2">
            <span className="text-xl">📚</span>
            En cours d&apos;apprentissage
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[/*
              { name: 'CCNA (Cisco Certified Network Associate)', progress: 45, org: 'Cisco' },
              { name: 'CompTIA Security+', progress: 30, org: 'CompTIA' },
              { name: 'AWS Cloud Practitioner', progress: 20, org: 'Amazon Web Services' },
            */].map(item => (
              <div key={item.name} className="card p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-brand-500">{item.org}</span>
                  <span className="text-xs font-mono text-slate-400">{item.progress}%</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-3">{item.name}</p>
                <div className="skill-bar">
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${item.progress}%`, background: 'linear-gradient(90deg, #1d4ed8, #60a5fa)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
