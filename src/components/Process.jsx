const steps = [
  { img: 'discovery', title: 'Discovery', text: 'We agree on goals, scope and timeline.', badge: 'Fixed quote' },
  { img: 'kickoff', title: 'Kickoff', text: 'Work starts once your deposit clears.', badge: 'Pay 50%', pay: true },
  { img: 'build', title: 'Build', text: 'You test previews and ask for changes.', badge: 'Staging previews' },
  { img: 'handover', title: 'Handover', text: 'We launch and I walk you through it.', badge: 'Pay 50%', pay: true },
]

export default function Process() {
  return (
    <div className="pt-xl mt-md border-t border-border-hairline/70 flex flex-col gap-xl">
        <div className="flex flex-col items-center text-center gap-xs">
          <span className="font-mono text-mono-sm uppercase text-orange-deep">HOW IT WORKS</span>
          <h3 className="font-display text-section-mobile md:text-section-lg text-ink">From discovery to delivery.</h3>
          <p className="font-body text-body-md text-ink-muted max-w-md">Four steps. You pay half to start and half at handover.</p>
        </div>
        <ol className="grid md:grid-cols-4 md:gap-md">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex md:flex-col gap-md pb-lg md:pb-0 last:pb-0">
              {i < 3 && <span aria-hidden="true" className="absolute border-orange-accent border-dashed left-5 top-10 bottom-0 border-l-2 md:left-10 md:right-[-20px] md:top-5 md:bottom-auto md:border-l-0 md:border-t-2" />}
              <span className={`relative z-10 w-10 h-10 shrink-0 rounded-full inline-flex items-center justify-center font-display text-body-lg border-2 border-orange-accent ${s.pay ? 'bg-orange-deep border-orange-deep text-on-orange' : 'bg-cream text-ink'}`}>{i + 1}</span>
              <div className="flex-1 flex flex-col items-start gap-xs rounded-lg bg-surface border border-border-hairline p-sm shadow-sm">
                <img src={`/images/${s.img}.webp`} alt="" className="w-full aspect-[16/9] md:aspect-[4/3] object-cover rounded" />
                <h4 className="font-display text-title-lg text-ink pt-xs">{s.title}</h4>
                <p className="font-body text-body-md text-ink-muted flex-1">{s.text}</p>
                <span className={`px-sm py-1 rounded-full font-mono text-mono-sm uppercase ${s.pay ? 'bg-orange-deep text-on-orange' : 'bg-cream border border-border-hairline text-ink-muted'}`}>{s.badge}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="self-center text-center font-body text-body-md text-ink-muted rounded-full border border-dashed border-border-hairline px-lg py-sm"><strong className="text-ink font-semibold">Optional after launch:</strong> monthly maintenance and updates.</p>
    </div>
  )
}
