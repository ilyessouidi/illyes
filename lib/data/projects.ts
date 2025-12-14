import type { Project } from "@/lib/types"

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform Redesign",
    slug: "ecommerce-platform",
    category: "both",
    description:
      "Complete redesign and rebuild of a high-traffic e-commerce platform, improving conversion rates by 45%.",
    shortDescription: "E-commerce platform with enhanced UX and performance",
    thumbnail: "/modern-ecommerce-interface.png",
    tags: ["Next.js", "TypeScript", "Shopify", "UI/UX"],
    featured: true,
    year: 2024,
    client: "Retail Co",
    role: "Lead Developer & Designer",
    duration: "4 months",
    link: {
      url: "https://example.com",
      label: "View Live",
    },
  },
  {
    id: "2",
    title: "Brand Identity System",
    slug: "brand-identity",
    category: "design",
    description:
      "Comprehensive brand identity system including logo, typography, color palette, and design guidelines.",
    shortDescription: "Modern brand identity with full design system",
    thumbnail: "/brand-identity-design-system-colorful.jpg",
    tags: ["Branding", "Figma", "Design System", "UI/UX"],
    featured: true,
    year: 2024,
    role: "Brand Designer",
    duration: "2 months",
  },
  {
    id: "3",
    title: "3D Product Configurator",
    slug: "3d-configurator",
    category: "development",
    description: "Interactive 3D product configurator with real-time rendering using Three.js and React Three Fiber.",
    shortDescription: "Real-time 3D product customization tool",
    thumbnail: "/3d-product-visualization-interface.jpg",
    tags: ["React", "Three.js", "WebGL", "TypeScript"],
    featured: true,
    year: 2023,
    role: "Frontend Developer",
    duration: "3 months",
    github: "https://github.com/username/project",
  },
  {
    id: "4",
    title: "Financial Dashboard",
    slug: "financial-dashboard",
    category: "both",
    description: "Real-time financial analytics dashboard with interactive charts and data visualization.",
    shortDescription: "Analytics dashboard with real-time data",
    thumbnail: "/financial-dashboard-analytics-charts.jpg",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    featured: true,
    year: 2023,
    role: "Full Stack Developer",
    duration: "5 months",
    link: {
      url: "https://example.com",
      label: "View Case Study",
    },
  },
  {
    id: "5",
    title: "Mobile App Design",
    slug: "mobile-app-design",
    category: "design",
    description: "Complete UI/UX design for a health and wellness mobile application.",
    shortDescription: "Health app with intuitive user experience",
    thumbnail: "/mobile-app-design-interface-modern.jpg",
    tags: ["Figma", "UI/UX", "Mobile Design", "Prototyping"],
    featured: false,
    year: 2023,
    role: "UI/UX Designer",
    duration: "3 months",
  },
  {
    id: "6",
    title: "AI Chat Interface",
    slug: "ai-chat-interface",
    category: "development",
    description: "Modern chat interface with AI capabilities, real-time responses, and rich media support.",
    shortDescription: "AI-powered chat with streaming responses",
    thumbnail: "/ai-chat-interface-modern-dark.jpg",
    tags: ["Next.js", "AI SDK", "WebSockets", "TypeScript"],
    featured: true,
    year: 2024,
    role: "Frontend Developer",
    duration: "2 months",
    github: "https://github.com/username/ai-chat",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getProjectsByCategory(category: "development" | "design" | "both") {
  return projects.filter((p) => p.category === category)
}
