import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import { scrollToContact } from './data/siteData'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [contactPrefill, setContactPrefill] = useState(null)

  const handleRequestService = useCallback((service) => {
    setContactPrefill({
      service: service.id,
      message: `Hi, I'm interested in your ${service.title} service. Please contact me with more details.`,
    })
    scrollToContact()
  }, [])

  const handleRequestProject = useCallback((project) => {
    setContactPrefill({
      service: project.serviceId,
      message: `Hi, I saw your "${project.title}" project and I'd like something similar. Please share details and pricing.`,
    })
    scrollToContact()
  }, [])

  return (
    <div className="min-h-screen bg-white text-lumovix-navy antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onRequestService={handleRequestService} />
        <Portfolio
          onViewProject={setActiveProject}
        />
        <CTA />
        <Contact prefill={contactPrefill} />
      </main>
      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestProject={handleRequestProject}
      />
    </div>
  )
}
