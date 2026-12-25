import Process from './Process.jsx'
import Icon from './Icon.jsx'

export default function Services({ onInquire }) {
  return (
    <section id="services" className="scroll-mt-20 py-xl md:py-section border-b border-border-hairline/70">
      <div className="max-w-[1120px] mx-auto px-md md:px-lg flex flex-col gap-xl">
        <div className="flex flex-col items-center text-center gap-xs">
          <span className="font-mono text-mono-sm uppercase text-orange-deep">
            SERVICES
          </span>
          <h2 className="font-display text-section-mobile md:text-section-lg text-ink text-balance">
            How we can work together.
          </h2>
          <p className="font-body text-body-md text-ink-muted max-w-md text-pretty">
            Solutions tailored to help your business ship faster and scale smarter.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-lg gap-y-xl pt-lg items-stretch">
          <article className="mt-lg h-full flex flex-col items-center text-center justify-between px-lg pb-lg pt-0 rounded-lg bg-surface border border-border-hairline/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center gap-md w-full">
              <div className="-mt-10 w-4/5 max-w-[300px] aspect-[4/3] rounded-lg overflow-hidden bg-cream border border-border-hairline/60 shadow-md">
                <img src="/images/web.webp" alt="3D render of modern web and mobile website development" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col items-center gap-xs pt-xs">
                <span className="font-mono text-mono-sm uppercase text-orange-deep">
                  WEB ENGINEERING
                </span>
                <h3 className="font-display text-title-lg text-ink">
                  Website Development
                </h3>
                <p className="font-body text-body-md text-ink-muted max-w-sm text-pretty">
                  High-converting company websites, landing pages, and responsive web applications engineered for speed and clarity.
                </p>
              </div>
            </div>
            <div className="pt-md">
              <a href="#contact" onClick={() => onInquire('Website Development')} className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-mono text-mono-sm uppercase transition-all">
                <span>
                  INQUIRE
                </span>
                <Icon name="arrow_outward" className="text-body-md" />
              </a>
            </div>
          </article>
          <article className="mt-lg h-full flex flex-col items-center text-center justify-between px-lg pb-lg pt-0 rounded-lg bg-surface border border-border-hairline/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center gap-md w-full">
              <div className="-mt-10 w-4/5 max-w-[300px] aspect-[4/3] rounded-lg overflow-hidden bg-cream border border-border-hairline/60 shadow-md">
                <img src="/images/automation.webp" alt="3D isometric illustration of connected business automation workflows" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col items-center gap-xs pt-xs">
                <span className="font-mono text-mono-sm uppercase text-orange-deep">
                  OPERATIONS
                </span>
                <h3 className="font-display text-title-lg text-ink">
                  Business Automations
                </h3>
                <p className="font-body text-body-md text-ink-muted max-w-sm text-pretty">
                  Automated CRM, invoicing, Slack, and WhatsApp pipelines that eliminate repetitive manual data entry.
                </p>
              </div>
            </div>
            <div className="pt-md">
              <a href="#contact" onClick={() => onInquire('Business Automations')} className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-mono text-mono-sm uppercase transition-all">
                <span>
                  INQUIRE
                </span>
                <Icon name="arrow_outward" className="text-body-md" />
              </a>
            </div>
          </article>
          <article className="mt-lg h-full flex flex-col items-center text-center justify-between px-lg pb-lg pt-0 rounded-lg bg-surface border border-border-hairline/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center gap-md w-full">
              <div className="-mt-10 w-4/5 max-w-[300px] aspect-[4/3] rounded-lg overflow-hidden bg-cream border border-border-hairline/60 shadow-md">
                <img src="/images/software.webp" alt="3D render of custom software dashboard and modular system blocks" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col items-center gap-xs pt-xs">
                <span className="font-mono text-mono-sm uppercase text-orange-deep">
                  SYSTEMS
                </span>
                <h3 className="font-display text-title-lg text-ink">
                  Custom Software
                </h3>
                <p className="font-body text-body-md text-ink-muted max-w-sm text-pretty">
                  Tailored internal portals, client dashboards, and backend APIs built around your exact operational rules.
                </p>
              </div>
            </div>
            <div className="pt-md">
              <a href="#contact" onClick={() => onInquire('Custom Software')} className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-mono text-mono-sm uppercase transition-all">
                <span>
                  INQUIRE
                </span>
                <Icon name="arrow_outward" className="text-body-md" />
              </a>
            </div>
          </article>
          <article className="mt-lg h-full flex flex-col items-center text-center justify-between px-lg pb-lg pt-0 rounded-lg bg-surface border border-border-hairline/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center gap-md w-full">
              <div className="-mt-10 w-4/5 max-w-[300px] aspect-[4/3] rounded-lg overflow-hidden bg-cream border border-border-hairline/60 shadow-md">
                <img src="/images/ai.webp" alt="3D isometric illustration of AI integration core and assistant cards" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col items-center gap-xs pt-xs">
                <span className="font-mono text-mono-sm uppercase text-orange-deep">
                  APPLIED AI
                </span>
                <h3 className="font-display text-title-lg text-ink">
                  AI Integration
                </h3>
                <p className="font-body text-body-md text-ink-muted max-w-sm text-pretty">
                  LLM assistants, RAG document search, and automated WhatsApp/support triage integrated safely into your stack.
                </p>
              </div>
            </div>
            <div className="pt-md">
              <a href="#contact" onClick={() => onInquire('AI Integration')} className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cream/70 hover:bg-cream text-ink backdrop-blur-md border border-ink/70 font-mono text-mono-sm uppercase transition-all">
                <span>
                  INQUIRE
                </span>
                <Icon name="arrow_outward" className="text-body-md" />
              </a>
            </div>
          </article>
        </div>
        <Process />
      </div>
    </section>
  )
}
