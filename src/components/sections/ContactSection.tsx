'use client'

import { useState, FormEvent } from 'react'
import { siteConfig } from '@/lib/data'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-surface-card">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-subtitle">Parlons-en</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Me <span className="gradient-text">contacter</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Vous avez un projet, une opportunité de stage ou simplement envie d&apos;échanger
            sur les technologies IT ? Je suis disponible !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-5 text-lg">
                Informations de contact
              </h3>
              <div className="space-y-4">
                <ContactInfo icon="📧" label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
                <ContactInfo icon="📍" label="Localisation" value={siteConfig.location} />
                <ContactInfo icon="💼" label="LinkedIn" value="celestinsoumaoro" href={siteConfig.linkedin} />
                <ContactInfo icon="🐙" label="GitHub" value="celestinsoumaoro" href={siteConfig.github} />
                {siteConfig.whatsapp && (
                  <ContactInfo icon="📱" label="WhatsApp" value={siteConfig.whatsapp} href={`https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}`} />
                )}
              </div>
            </div>

            {/* Availability badge */}
            <div className="card p-5 border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-950/30">
              <div className="flex items-center gap-3 mb-2">
                <span className="glow-dot" />
                <span className="font-medium text-brand-700 dark:text-brand-300">Disponible</span>
              </div>
              <p className="text-sm text-brand-600 dark:text-brand-400">
                Actuellement disponible pour des stages, des alternances ou des projets freelance en réseaux et IT.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card p-8">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-6 text-lg">
                Envoyer un message
              </h3>

              {status === 'success' ? (
                <div className="flex flex-col items-center py-12 gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-lg">Message envoyé !</h4>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Je vous répondrai dans les plus brefs délais.</p>
                  </div>
                  <button onClick={() => setStatus('idle')} className="btn-secondary text-sm mt-2">
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Nom complet <span className="text-brand-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Votre nom"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email <span className="text-brand-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="votre@email.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Sujet <span className="text-brand-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Objet de votre message"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Message <span className="text-brand-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Votre message..."
                      className="form-input resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-600 dark:text-red-400">
                      ❌ Une erreur s&apos;est produite. Veuillez réessayer ou me contacter directement par email.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                        </svg>
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactInfo({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white dark:hover:bg-surface-panel transition-colors">
      <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 flex items-center justify-center text-lg flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-mono text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="block">{inner}</a>
  }
  return <div>{inner}</div>
}
