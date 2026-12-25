import { useEffect, useState } from 'react'
import { config, ext } from '../config'

const levels = ['bg-cream border border-border-hairline/60', 'bg-orange-accent/25', 'bg-orange-accent/55', 'bg-orange-accent', 'bg-orange-deep']
const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
import Icon from './Icon.jsx'

export default function Work() {
  const [data, setData] = useState(null)
  useEffect(() => {
    if (!config.github) return
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(config.github)}?y=last`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => {})
  }, [])
  const days = data?.contributions
  const pad = days ? new Date(days[0].date).getUTCDay() : 0
  const cells = days || Array.from({ length: 364 }, () => ({ level: 0 }))
  const start = new Date()
  const months = Array.from({ length: 12 }, (_, i) => month.format(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() - 11 + i, 1)))
  const profile = config.github && `https://github.com/${config.github}`
  return (
    <section id="github" className="scroll-mt-20 py-xl md:py-section bg-cream-soft border-b border-border-hairline/70">
      <div className="max-w-[1040px] mx-auto px-md md:px-lg flex flex-col gap-md">
        <div className="flex flex-wrap items-center justify-between gap-sm pb-sm border-b border-border-hairline">
          <div className="flex items-center gap-sm">
            <span className="font-display text-title-lg text-ink">
              GitHub & Build Log
            </span>
            
          </div>
          <a {...ext(profile)} className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface/70 hover:bg-surface text-ink backdrop-blur-md border border-ink/60 font-mono text-mono-sm transition-all">
            <svg className="w-4 h-4 shrink-0 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>
              @{config.github || config.handle}
            </span>
            <Icon name="arrow_outward" className="text-body-md" />
          </a>
        </div>
        <div className="rounded-lg bg-surface border border-border-hairline p-md md:p-lg shadow-sm flex flex-col gap-md">
          <div className="flex flex-wrap items-baseline justify-between gap-sm">
            <p className="font-body text-body-md text-ink-muted">
              <strong className="font-display text-title-lg text-ink tabular-nums">
                {data ? `${data.total.lastYear.toLocaleString()} contributions` : 'Build log'}
              </strong>
              {data ? ' in the last year' : ' — activity appears here soon'}
            </p>
            <a {...ext(profile)} className="font-mono text-mono-sm uppercase text-orange-deep hover:underline inline-flex items-center gap-xs">
              <span>
                EXPLORE REPOS
              </span>
              <Icon name="arrow_outward" className="text-body-md" />
            </a>
          </div>
          <div className="w-full overflow-x-auto pb-xs">
            <div className="min-w-[720px] flex flex-col gap-xs">
              <div className="grid grid-cols-12 pl-9 font-mono text-[11px] text-ink-muted">
{months.map(m => <span key={m}>{m}</span>)}
</div>
              <div className="flex items-stretch gap-xs">
                <div className="w-8 shrink-0 flex flex-col justify-between py-3 font-mono text-[11px] text-ink-muted leading-none">
                  <span>
                    Mon
                  </span>
                  <span>
                    Wed
                  </span>
                  <span>
                    Fri
                  </span>
                </div>
                <div className="flex-1 grid grid-flow-col grid-rows-7 gap-1" role="img" aria-label="GitHub contribution activity">
{Array.from({ length: pad }, (_, i) => <span key={i} className="w-3 h-3" />)}
{cells.map((d, i) => <span key={d.date || i} className={`w-3 h-3 rounded-sm ${levels[d.level]}`} />)}
</div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-sm pt-xs border-t border-border-hairline/70">
            <span className="font-mono text-[11px] uppercase text-ink-muted">
              WEB APPS • AUTOMATIONS • CUSTOM SOFTWARE • AI
            </span>
            <div className="flex items-center gap-xs font-mono text-[11px] text-ink-muted">
              <span>
                Less
              </span>
              <span className="w-3 h-3 rounded-sm bg-cream border border-border-hairline/60" />
              <span className="w-3 h-3 rounded-sm bg-orange-accent/25" />
              <span className="w-3 h-3 rounded-sm bg-orange-accent/55" />
              <span className="w-3 h-3 rounded-sm bg-orange-accent" />
              <span className="w-3 h-3 rounded-sm bg-orange-deep" />
              <span>
                More
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
