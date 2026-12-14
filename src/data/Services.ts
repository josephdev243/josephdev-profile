import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faPalette,
  faCode,
  faLightbulb,
  faArrowRight,
  faEnvelope,
  faGraduationCap,
  faDownload,
  faServer,
  faDatabase,
  faCloud,
  faBug,
  faLaptopCode,
  faLocationDot,
  faPhone,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons'
import { faSquareXTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons'

import profileImage from '@/assets/images/Joseph.jpeg'
import profileThumb from '@/assets/images/Jose.jpeg'
import cropImage from '@/assets/images/Crop.jpg'
import springBootImage from '@/assets/images/Sprin-boot.jpg'
import mindCareImage from '@/assets/images/Mind-wellness.jpg'
import healthLinkImage from '@/assets/images/Health-care.jpg'

export interface NavLink {
  name: string
  url: string
}

export interface FloatingCard {
  title: string
  icon: IconDefinition
  position: string
}

export interface JourneyItem {
  year: string
  title: string
  description: string
  icon: IconDefinition
}

export interface Skill {
  name: string
  level: string
}

export interface SkillGroup {
  title: string
  icon: IconDefinition
  skills: Skill[]
}

export interface Project {
  image: string
  title: string
  description: string
  technologies: string[]
  github: string
}

export interface ServiceItem {
  title: string
  description: string
  icon: IconDefinition
}

export interface ContactInfoItem {
  title: string
  details: string[]
  icon: IconDefinition
}

export interface SocialLink {
  name: string
  icon: IconDefinition
  url: string
}

export interface HeroContent {
  name: string
  role: string
  intro: string
  profileImage: string
  primaryAction: { label: string; url: string; icon: IconDefinition }
  secondaryAction: { label: string; url: string; icon: IconDefinition }
}

export const navLinks: NavLink[] = [
  { name: 'Home', url: '#hero' },
  { name: 'About', url: '#about' },
  { name: 'Resume', url: '#resume' },
  { name: 'Portfolio', url: '#portfolio' },
  { name: 'Services', url: '#services' },
  { name: 'Contact', url: '#contact' }
]

export const heroContent: HeroContent = {
  name: 'Joseph Omondi',
  role: 'Software Developer.',
  intro:
    "I'm a Computer Science student who enjoys building applications, working with backend technologies, and figuring out how things work. I'm constantly learning, experimenting with new ideas, and improving my skills through practical projects.",
  profileImage,
  primaryAction: { label: 'View My Work', url: '#portfolio', icon: faArrowRight },
  secondaryAction: { label: 'Get In Touch', url: '#contact', icon: faEnvelope }
}

export const floatingCards: FloatingCard[] = [
  { title: 'Testing Systems', icon: faPalette, position: 'card-1' },
  { title: 'Development', icon: faCode, position: 'card-2' },
  { title: 'Creative Ideas', icon: faLightbulb, position: 'card-3' }
]

export const aboutContent = {
  name: 'Joseph',
  profileImage,
  intro:
    'I am a Computer Science student passionate about software development, technology, and problem-solving. I enjoy exploring new technologies, developing practical applications, and creating digital solutions that address real-world challenges. My goal is to become a well-rounded developer who builds reliable, useful, and impactful software.',
  cvUrl: '/assets/Joseph_Omondi_CV.pdf',
  cvLabel: 'Download CV',
  cvIcon: faDownload,
  workLabel: 'View My Work',
  workIcon: faArrowRight
}

export const journeyItems: JourneyItem[] = [
  {
    year: '2023',
    title: 'Started Computer Science',
    description: 'Began my academic journey in Computer Science at Kisii University.',
    icon: faGraduationCap
  },
  {
    year: '2025',
    title: 'Practical Development',
    description: 'Expanded my programming experience through software development projects and practical learning.',
    icon: faCode
  },
  {
    year: '2026',
    title: 'Growing as a Developer',
    description: 'Continuing to build real-world applications, explore emerging technologies, and strengthen my technical skills.',
    icon: faLightbulb
  }
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Development',
    icon: faCode,
    skills: [
      { name: 'HTML & CSS', level: 'Practical experience' },
      { name: 'JavaScript', level: 'Developing' },
      { name: 'Vue.js', level: 'Currently learning' },
      { name: 'Tailwind CSS', level: 'Currently learning' }
    ]
  },
  {
    title: 'Backend Development',
    icon: faServer,
    skills: [
      { name: 'Python', level: 'Practical experience' },
      { name: 'Django', level: 'Developing' },
      { name: 'Java', level: 'Developing' },
      { name: 'REST APIs', level: 'Developing' }
    ]
  },
  {
    title: 'Databases',
    icon: faDatabase,
    skills: [
      { name: 'PostgreSQL', level: 'Developing' },
      { name: 'MySQL', level: 'Developing' },
      { name: 'SQL', level: 'Practical experience' }
    ]
  },
  {
    title: 'Tools & Technologies',
    icon: faCloud,
    skills: [
      { name: 'Git & GitHub', level: 'Practical experience' },
      { name: 'Docker', level: 'Developing' },
      { name: 'Linux', level: 'Practical experience' },
      { name: 'Postman', level: 'Developing' }
    ]
  }
]

export const projects: Project[] = [
  {
    image: cropImage,
    title: 'YieldPrediction',
    description:
      'An AgriTech platform designed to help farmers make informed agricultural decisions. It focuses on crop yield prediction and the use of environmental and agricultural data to support better farm planning and productivity.',
    technologies: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    github: 'https://github.com/josephdev243/YieldPrediction'
  },
  {
    image: springBootImage,
    title: 'Springboot-store',
    description:
      'A Java backend development project built with Spring Boot. It explores server-side application development, RESTful web services, and the structure of a Spring-based application.',
    technologies: ['Java', 'Spring Boot', 'Maven', 'REST APIs'],
    github: 'https://github.com/josephdev243/springboot-store'
  },
  {
    image: mindCareImage,
    title: 'MindCare',
    description:
      'A mental wellness project focused on making digital support more accessible through useful software features and user-friendly digital experiences.',
    technologies: ['Software Development', 'UI Design'],
    github: ''
  },
  {
    image: healthLinkImage,
    title: 'HealthLink',
    description:
      'A healthcare-focused software project aimed at using technology to improve access to health-related information and services through a connected digital experience.',
    technologies: ['Software Development', 'Web Technologies'],
    github: 'https://github.com/josephdev243/HealthLinkAI'
  }
]

export const serviceItems: ServiceItem[] = [
  {
    title: 'Web Development',
    description: 'Building responsive and user-friendly websites using modern web technologies to create accessible and engaging digital experiences.',
    icon: faCode
  },
  {
    title: 'Backend Development',
    description: 'Developing server-side applications and REST APIs using technologies such as Python, Django and Java with Spring Boot.',
    icon: faServer
  },
  {
    title: 'Database Development',
    description: 'Designing and working with relational databases to organize, manage and retrieve application data efficiently.',
    icon: faDatabase
  },
  {
    title: 'Software Testing',
    description: 'Testing applications, identifying bugs, checking functionality and reporting issues to help improve software quality.',
    icon: faBug
  },
  {
    title: 'Application Development',
    description: 'Developing practical software applications that address specific problems and provide useful solutions to users.',
    icon: faLaptopCode
  },
  {
    title: 'Technical Problem-Solving',
    description: 'Analyzing technical challenges, troubleshooting application issues and exploring effective ways to improve existing systems.',
    icon: faLightbulb
  }
]

export const contactInfoItems: ContactInfoItem[] = [
  { title: 'Location', details: ['Kisii, Kenya'], icon: faLocationDot },
  { title: 'Phone Number', details: ['0794084764'], icon: faPhone },
  { title: 'Email Address', details: ['josephdev243@gmail.com'], icon: faEnvelope }
]

export const contactFormConfig = {
  heading: 'Get In Touch',
  subheading: 'Contact Me',
  intro: 'Contact Info',
  submitLabel: 'Send Message',
  submittingLabel: 'Sending...',
  submitIcon: faPaperPlane,
  successMessage: 'Your message has been sent.'
}

export const footerContent = {
  name: 'Joseph Omondi',
  profileThumb,
  navLinks: [
    { name: 'About', url: '#about' },
    { name: 'Portfolio', url: '#portfolio' },
    { name: 'Contact', url: '#contact' }
  ] as NavLink[],
  socialLinks: [
    { name: 'Twitter', icon: faSquareXTwitter, url: 'https://twitter.com/' },
    { name: 'Instagram', icon: faInstagram, url: 'https://instagram.com/' },
    { name: 'LinkedIn', icon: faLinkedin, url: 'https://linkedin.com/' }
  ] as SocialLink[]
}

const servicesExport = {
  navLinks,
  heroContent,
  floatingCards,
  aboutContent,
  journeyItems,
  skillGroups,
  projects,
  serviceItems,
  contactInfoItems,
  contactFormConfig,
  footerContent
}

export default servicesExport
