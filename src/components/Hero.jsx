import { useState } from 'react'
import { config, waLink } from '../config'
import Icon from './Icon.jsx'

export default function Hero() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!config.email) return
    try {
      await navigator.clipboard.writeText(config.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${config.email}`
    }
  }
  return (
    <section id="top" className="py-xl md:py-section border-b border-border-hairline/70">
      <div className="max-w-[960px] mx-auto px-md md:px-lg flex flex-col items-center text-center gap-lg">
        <span className="font-mono text-mono-sm uppercase text-ink-muted">
          MANSUR IMAN • SOFTWARE & AI ENGINEER
        </span>
        <h1 className="font-display text-hero-mobile md:text-hero-lg text-ink text-balance">
          Here to build it sharp, here to make it scale.
        </h1>
        <div className="w-full max-w-[680px] pt-sm grid grid-cols-1 sm:grid-cols-2 gap-lg items-start">
          <div className="flex flex-col items-center gap-sm">
            <span className="font-body text-label-md text-ink-muted">
              Start a quick chat
            </span>
            <div className="flex flex-wrap items-center justify-center gap-xs">
              <a {...waLink()} className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-orange-deep/90 hover:bg-orange-deep text-on-orange backdrop-blur-md border border-surface/30 font-display text-label-md tracking-wider uppercase shadow-sm transition-all">
                <Icon name="chat" className="text-body-md" />
                <span>
                  WHATSAPP
                </span>
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center gap-sm">
            <span className="font-body text-label-md text-ink-muted">
              Email directly
            </span>
            <button onClick={copy} type="button" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface/65 hover:bg-surface/95 text-ink backdrop-blur-md border border-ink/75 font-display text-label-md tracking-wider uppercase shadow-sm transition-all">
              <span aria-live="polite">{copied ? 'COPIED TO CLIPBOARD' : (config.email || 'COPY EMAIL').toUpperCase()}</span>
            </button>
          </div>
        </div>
        <a href="#services" className="pt-md inline-flex items-center gap-xs font-body text-label-md text-ink-muted hover:text-ink transition-colors">
          <span>
            Alternatively, explore services & work
          </span>
          <span className="w-6 h-6 rounded-full border border-border-hairline inline-flex items-center justify-center bg-surface/60 backdrop-blur-sm" aria-hidden="true">
            <Icon name="arrow_downward" className="text-body-md" />
          </span>
        </a>
      </div>
    </section>
  )
}
