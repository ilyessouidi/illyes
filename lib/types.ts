export interface Project {
  id: string
  title: string
  slug: string
  category: "development" | "design" | "both"
  description: string
  shortDescription: string
  thumbnail: string
  tags: string[]
  featured: boolean
  year: number
  client?: string
  role: string
  duration?: string
  link?: {
    url: string
    label: string
  }
  github?: string
  awards?: string[]
}

export interface CaseStudy extends Project {
  hero: {
    image: string
    video?: string
  }
  challenge: string
  solution: string
  process: {
    title: string
    description: string
    image?: string
  }[]
  results: {
    metric: string
    value: string
    description: string
  }[]
  testimonial?: {
    quote: string
    author: string
    role: string
    avatar?: string
  }
  gallery: {
    src: string
    alt: string
    caption?: string
  }[]
  techStack: string[]
  nextProject?: {
    slug: string
    title: string
  }
}

export interface SkillCategory {
  name: string
  skills: {
    name: string
    level: number
    years?: number
  }[]
}

export interface Experience {
  company: string
  role: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
}
