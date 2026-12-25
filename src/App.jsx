import { useState } from 'react'
import { waLink } from './config'
import Icon from './components/Icon.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Work from './components/Work.jsx'
import Social from './components/Social.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [service, setService] = useState('Website Development')
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services onInquire={setService} />
        <Projects />
        <Work />
        <Social />
        <Contact service={service} setService={setService} />
      </main>
      <a {...waLink()} aria-label="Chat with Mansur Iman on WhatsApp" className="fixed bottom-md right-md z-40 inline-flex items-center gap-xs px-md py-sm rounded-full bg-orange-deep/90 hover:bg-orange-deep text-on-orange backdrop-blur-md border border-surface/40 shadow-lg font-mono text-mono-sm uppercase transition-all">
        <Icon name="chat" className="text-title-lg" />
        <span>WHATSAPP</span>
      </a>
    </div>
  )
}
