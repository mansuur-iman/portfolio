import { useState } from 'react'
import Icon from './Icon.jsx'
import { ext } from '../config'
import { projects } from '../projects'

// Shows your screenshot, or a simple drawing until you add one
function Screen({ kind, image, alt, className = '' }) {
  const bar = (w, c = 'bg-ink/10') => <span className={`block h-2 rounded-full ${w} ${c}`} />
  return (
    <div className={`flex flex-col rounded-md border border-border-hairline bg-surface shadow-md overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 px-sm py-xs border-b border-border-hairline bg-cream-soft">
        {[0, 1, 2].map(i => <span key={i} className="w-2 h-2 rounded-full bg-border-hairline" />)}
      </div>
      {image ? <img src={image} alt={alt} className="flex-1 min-h-0 w-full object-cover object-top" /> : <div className="relative flex-1 p-sm" aria-hidden="true">
        {kind === 'store' && <div className="h-full flex flex-col gap-sm"><div className="flex-1 rounded bg-cream flex flex-col justify-center gap-xs p-md">{bar('w-1/2', 'bg-ink/30')}{bar('w-1/3')}{bar('w-1/5', 'bg-orange-deep')}</div><div className="grid grid-cols-4 gap-xs h-1/3">{[0,1,2,3].map(i => <span key={i} className="rounded bg-orange-accent/15" />)}</div></div>}
        {kind === 'chat' && <div className="h-full flex gap-sm"><div className="w-1/4 flex flex-col gap-sm">{bar('w-full')}{bar('w-4/5')}{bar('w-full')}</div><div className="flex-1 flex flex-col justify-end gap-xs"><span className="self-start w-1/2 h-5 rounded-full bg-cream" /><span className="self-end w-2/5 h-5 rounded-full bg-orange-deep/80" /><span className="self-start w-1/3 h-5 rounded-full bg-cream" /></div></div>}
        {kind === 'blog' && <div className="h-full flex gap-sm"><div className="flex-1 flex flex-col gap-xs"><span className="flex-1 rounded bg-cream" />{bar('w-3/4', 'bg-ink/30')}{bar('w-full')}{bar('w-5/6')}</div><div className="w-1/3 flex flex-col gap-xs">{[0,1,2].map(i => <span key={i} className="flex-1 rounded border border-border-hairline" />)}</div></div>}
      </div>}
    </div>
  )
}

const Tags = ({ list }) => <ul className="flex flex-wrap gap-xs">{list.map(t => <li key={t} className="px-sm py-1 rounded-full bg-cream border border-border-hairline font-mono text-mono-sm uppercase text-ink-muted">{t}</li>)}</ul>
const solid = 'inline-flex items-center gap-xs px-lg py-xs rounded-full bg-orange-deep/90 hover:bg-orange-deep text-on-orange font-display text-label-md uppercase tracking-wider'
const outline = 'inline-flex items-center gap-xs px-md py-xs rounded-full border border-ink/70 text-ink font-display text-label-md uppercase tracking-wider hover:bg-cream'
const Buttons = ({ project }) => (
  <div className="flex flex-wrap gap-sm pt-xs">
    <a {...ext(project.live)} className={solid}>View live <Icon name="arrow_outward" /></a>
    <a {...ext(project.code)} className={outline}>Code</a>
  </div>
)

export default function Projects() {
  const [tab, setTab] = useState(0)
  const [featured, ...others] = projects
  return (
    <section id="work" className="scroll-mt-20 py-xl md:py-section bg-cream-soft border-b border-border-hairline/70">
      <div className="max-w-[1040px] mx-auto px-md md:px-lg flex flex-col gap-lg">
        <div className="flex flex-col items-center text-center gap-xs pb-md">
          <span className="font-mono text-mono-sm uppercase text-orange-deep">SELECTED WORK</span>
          <h2 className="font-display text-section-mobile md:text-section-lg text-ink">Things I’ve built.</h2>
        </div>
        <article className="grid md:grid-cols-5 rounded-lg overflow-hidden bg-surface border border-border-hairline shadow-sm">
          <div className="min-w-0 md:col-span-3 bg-orange-accent/10 p-md md:p-lg flex flex-col justify-center gap-sm">
            <Screen kind={featured.drawing} image={featured.shots[tab].image} alt={`${featured.name}: ${featured.shots[tab].tab}`} className="aspect-[4/3]" />
            <div className="grid grid-cols-3 gap-sm">
              {featured.shots.map((s, i) => (
                <button key={s.tab} type="button" aria-pressed={i === tab} onClick={() => setTab(i)} className={`py-sm rounded bg-surface font-mono text-mono-sm uppercase border-2 ${i === tab ? 'border-orange-accent text-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}>{s.tab}</button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 p-lg flex flex-col justify-center items-start gap-md">
            <span className="font-mono text-mono-sm uppercase text-orange-deep">{featured.label}</span>
            <h3 className="font-display text-section-mobile text-ink">{featured.name}</h3>
            <p className="font-body text-body-md text-ink-muted">{featured.text}</p>
            <Tags list={featured.tags} />
            <Buttons project={featured} />
          </div>
        </article>
        <div className="grid md:grid-cols-2 gap-lg">
          {others.map(p => (
            <article key={p.name} className="min-w-0 flex flex-col rounded-lg overflow-hidden bg-surface border border-border-hairline shadow-sm">
              <div className="bg-orange-accent/10 px-lg pt-lg"><Screen kind={p.drawing} image={p.shots[0].image} alt={`${p.name} screenshot`} className="aspect-[16/10] rounded-b-none border-b-0" /></div>
              <div className="flex-1 p-lg flex flex-col items-start gap-sm border-t border-border-hairline">
                <h3 className="font-display text-title-lg text-ink">{p.name}</h3>
                <p className="flex-1 font-body text-body-md text-ink-muted">{p.text}</p>
                <Tags list={p.tags} />
                <Buttons project={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
