import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Portfolio from './components/Portfolio'
// import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ProjectModal from './components/ProjectModal'
import ServiceModal from './components/ServiceModal'
import { scrollToContact } from './data/siteData'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [activeService, setActiveService] = useState(null)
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
        <Services onViewService={setActiveService} />
        <Process />
        <Portfolio onViewProject={setActiveProject} />
        {/* <Testimonials /> */}
        <FAQ />
        <CTA />
        <Contact prefill={contactPrefill} />
      </main>
      <Footer />

      <WhatsAppFloat />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestProject={handleRequestProject}
      />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onRequestService={handleRequestService}
      />
    </div>
  )
}
