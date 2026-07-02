import { Monitor, Smartphone, FolderOpen, GraduationCap, PartyPopper } from 'lucide-react'

export const services = [
  {
    id: 'web-development',
    icon: Monitor,
    title: 'Web Development',
    description:
      'Custom websites and web applications built with modern frameworks. Responsive, fast, and tailored to your business needs.',
    color: 'purple',
  },
  {
    id: 'mobile-development',
    icon: Smartphone,
    title: 'Mobile Application Development',
    description:
      'Native and cross-platform mobile apps for iOS and Android. Seamless user experiences that engage your audience.',
    color: 'indigo',
  },
  {
    id: 'portfolio',
    icon: FolderOpen,
    title: 'Portfolio',
    description:
      'Showcase your work with stunning portfolio websites. Stand out with creative designs that highlight your achievements.',
    color: 'violet',
  },
  {
    id: 'assignment-support',
    icon: GraduationCap,
    title: 'Assignment Support',
    description:
      'Expert guidance for academic and technical projects. Get professional help with coding assignments and research work.',
    color: 'deep',
  },
  {
    id: 'creative-e-invitation',
    icon: PartyPopper,
    title: 'Creative E-Invitation',
    description:
      'Beautiful digital invitations for weddings, birthdays, and special events. Animated, shareable, and designed to impress your guests.',
    color: 'purple',
  },
]

export const projects = [
  {
    id: 'royal-wedding-invite',
    title: 'Royal Wedding E-Invitation',
    category: 'Creative E-Invitation',
    serviceId: 'creative-e-invitation',
    description:
      'An elegant animated wedding invitation with RSVP form, event schedule, photo gallery, and shareable link for guests.',
    gradient: 'from-pink-500 to-lumovix-purple',
    image: '/assets/projects/project-wedding-invite.png',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    features: ['Animated intro', 'RSVP form', 'Event timeline', 'Photo gallery', 'WhatsApp share'],
    demoUrl: null,
    year: '2025',
  },
  {
    id: 'birthday-celebration-invite',
    title: 'Birthday Celebration Invite',
    category: 'Creative E-Invitation',
    serviceId: 'creative-e-invitation',
    description:
      'A fun and colorful birthday e-invitation with countdown timer, venue map, and music — perfect for sharing on social media.',
    gradient: 'from-amber-400 to-lumovix-violet',
    image: '/assets/projects/project-birthday-invite.png',
    technologies: ['React', 'Tailwind CSS', 'CSS Animations'],
    features: ['Countdown timer', 'Venue map', 'Background music', 'Guest message board'],
    demoUrl: null,
    year: '2025',
  },
  {
    id: 'lumovix-website',
    title: 'Lumovix Solution Website',
    category: 'Web Development',
    serviceId: 'web-development',
    description:
      'Modern corporate website for Lumovix Solution with responsive design, service showcase, and contact integration.',
    gradient: 'from-lumovix-purple to-lumovix-violet',
    image: '/assets/projects/project-lumovix-website.png',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    features: ['Responsive layout', 'Service sections', 'Contact form', 'Smooth navigation'],
    demoUrl: '/',
    year: '2026',
  },
  {
    id: 'smartshop-app',
    title: 'SmartShop Mobile App',
    category: 'Mobile Development',
    serviceId: 'mobile-development',
    description:
      'Cross-platform shopping app with product catalog, cart, order tracking, and push notifications for local businesses.',
    gradient: 'from-lumovix-indigo to-lumovix-purple',
    image: '/assets/projects/project-smartshop-app.png',
    technologies: ['React Native', 'Firebase', 'Node.js'],
    features: ['Product catalog', 'Shopping cart', 'Order tracking', 'Push notifications'],
    demoUrl: null,
    year: '2025',
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio Site',
    category: 'Portfolio',
    serviceId: 'portfolio',
    description:
      'A sleek personal portfolio for a software developer featuring project gallery, skills section, and downloadable resume.',
    gradient: 'from-lumovix-deep to-lumovix-violet',
    image: '/assets/projects/project-developer-portfolio.png',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    features: ['Project showcase', 'Skills timeline', 'Contact form', 'Dark mode'],
    demoUrl: null,
    year: '2025',
  },
  {
    id: 'edulearn-lms',
    title: 'EduLearn LMS Platform',
    category: 'Web Development',
    serviceId: 'web-development',
    description:
      'Learning management system with course modules, quizzes, student dashboards, and progress analytics for educators.',
    gradient: 'from-lumovix-violet to-lumovix-purple',
    image: '/assets/projects/project-edulearn-lms.png',
    technologies: ['MERN Stack', 'MongoDB', 'Express', 'React'],
    features: ['Course management', 'Quiz system', 'Student dashboard', 'Progress analytics'],
    demoUrl: null,
    year: '2025',
  },
]

export function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}
