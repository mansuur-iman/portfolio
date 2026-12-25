import { config } from '../config'
import Icon from './Icon.jsx'

export default function About() {
  return (
    <section id="about" className="overflow-x-clip scroll-mt-20 py-xl md:py-section bg-cream-soft border-b border-border-hairline/70">
      <div className="max-w-[1120px] mx-auto px-md md:px-lg flex flex-col gap-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-md">
            <span className="font-mono text-mono-sm uppercase text-orange-deep">
              WHO I AM
            </span>
            <h2 className="font-display text-section-mobile md:text-section-lg text-ink text-balance">
              {' '}A little bit about me.{' '}
            </h2>
            <p className="font-body text-body-lg text-ink-muted text-pretty max-w-prose">
              {' '}I’m{' '}
              <strong className="font-semibold text-ink">
                Mansur Iman
              </strong>
              , a Software and AI Engineer. I build fast web products, custom internal software, and{' '}
              <span className="bg-orange-accent/15 text-ink px-xs rounded-sm font-medium">
                practical AI integrations
              </span>
              {' '}for founders and growing teams.{' '}
            </p>
            <p className="font-body text-body-md text-ink-muted text-pretty max-w-prose">
              {' '}When off-the-shelf tools slow operations down, I design clean, reliable systems that connect your CRM, invoicing, and WhatsApp workflows so your team can focus on high-leverage work.{' '}
            </p>
            <p className="font-body text-body-md text-ink-muted text-pretty max-w-prose">
              {' '}You work directly with the engineer writing your code—from architecture and UI craft to deployment and ongoing automation monitoring.{' '}
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center py-md">
            <div className="relative w-full max-w-[340px] aspect-[4/5]">
              <div className="absolute inset-0 -rotate-6 rounded-lg bg-orange-accent/20 border border-border-hairline shadow-sm" aria-hidden="true" />
              <div className="absolute inset-0 rotate-3 rounded-lg bg-surface border border-border-hairline shadow-sm" aria-hidden="true" />
              <div className="relative h-full w-full rounded-lg overflow-hidden bg-surface border-2 border-surface shadow-md">
                {config.photo
  ? <img src={config.photo} alt="Mansur Iman" className="w-full h-full object-cover object-center" />
  : <span className="flex h-full w-full items-center justify-center bg-cream font-display text-hero-lg text-orange-deep">MI</span>}
              </div>
            </div>
          </div>
        </div>
        <div className="pt-xl border-t border-border-hairline/80 flex flex-col items-center text-center gap-lg">
          <div className="inline-flex items-center gap-sm">
            <span className="h-2 w-2 rounded-full bg-orange-accent inline-block" aria-hidden="true" />
            <h3 className="font-mono text-mono-sm uppercase text-orange-deep text-balance">
              {' '}Tools & technologies I’ve been working with{' '}
            </h3>
            <span className="h-2 w-2 rounded-full bg-orange-accent inline-block" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-md md:gap-lg max-w-[820px]">
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}React.js{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
                  <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                  <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                REACT
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}Next.js{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 16V8l7 10M15 8v5" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                NEXT.JS
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}TypeScript{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M7.5 10.5h5M10 10.5v6M14.5 15.5c.6.6 1.5.8 2.3.5.7-.3 1-1 .7-1.6-.3-.6-1-.8-1.8-1-.8-.2-1.3-.5-1.3-1.2 0-.8.7-1.4 1.7-1.4.7 0 1.3.2 1.8.6" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                TYPESCRIPT
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}Python{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M12 3c-3 0-3.5 1.4-3.5 3v2h5v1H7.5C5.5 9 4 10.5 4 12.8s1.2 3.7 3 3.7h1.5v-2c0-1.5 1.2-2.5 2.8-2.5h4.2c1.4 0 2.5-1.1 2.5-2.5V6c0-1.6-1.2-3-6-3z" />
                  <path d="M12 21c3 0 3.5-1.4 3.5-3v-2h-5v-1h6c2 0 3.5-1.5 3.5-3.8s-1.2-3.7-3-3.7h-1.5v2c0 1.5-1.2 2.5-2.8 2.5H8.5C7.1 12 6 13.1 6 14.5V18c0 1.6 1.2 3 6 3z" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                PYTHON
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}Node.js{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
                  <path d="M9.5 14.5v-5l5 5v-5" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                NODE.JS
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}Tailwind CSS{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6.5 10.5c1-3 3-4.5 5.5-4.5 3 0 3.8 2.2 5.2 2.8 1 .4 1.8.2 2.8-.8-1 3-3 4.5-5.5 4.5-3 0-3.8-2.2-5.2-2.8-1-.4-1.8-.2-2.8.8z" />
                  <path d="M4 16.5c1-3 3-4.5 5.5-4.5 3 0 3.8 2.2 5.2 2.8 1 .4 1.8.2 2.8-.8-1 3-3 4.5-5.5 4.5-3 0-3.8-2.2-5.2-2.8-1-.4-1.8-.2-2.8.8z" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                TAILWIND
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}OpenAI & LLMs{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M12 3l2.2 4.5L19 9.7l-4.5 2.2L12 16.5l-2.5-4.6L5 9.7l4.8-2.2L12 3z" />
                  <circle cx="12" cy="12" r="8.5" strokeDasharray="3 3" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                AI / LLMS
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}n8n & Workflows{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="5" cy="12" r="2.5" />
                  <circle cx="12" cy="6" r="2.5" />
                  <circle cx="19" cy="12" r="2.5" />
                  <circle cx="12" cy="18" r="2.5" />
                  <path d="M7.2 10.5l2.8-2.8M14 7.7l2.8 2.8M7.2 13.5l2.8 2.8M14 16.3l2.8-2.8" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                AUTOMATION
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}PostgreSQL{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <ellipse cx="12" cy="6.5" rx="7" ry="3" />
                  <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
                  <path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                POSTGRES
              </span>
            </div>
            <div className="group relative flex flex-col items-center gap-xs">
              <span className="opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity -top-7 px-sm py-0.5 rounded-full bg-orange-deep text-on-orange font-mono text-mono-sm shadow-sm absolute whitespace-nowrap">
                {' '}REST & APIs{' '}
              </span>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface/80 group-hover:bg-surface backdrop-blur-md border border-border-hairline group-hover:border-orange-accent group-hover:-translate-y-1 shadow-sm group-hover:shadow-md flex items-center justify-center transition-all">
                <svg className="w-7 h-7 text-ink group-hover:text-orange-deep transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" />
                </svg>
              </div>
              <span className="font-mono text-mono-sm text-ink-muted">
                APIS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
