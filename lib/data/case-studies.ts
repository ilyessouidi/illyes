import type { CaseStudy } from "@/lib/types"

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "E-Commerce Platform Redesign",
    slug: "ecommerce-platform",
    category: "both",
    description:
      "Complete redesign and rebuild of a high-traffic e-commerce platform, improving conversion rates by 45% and reducing page load times by 60%.",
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
    hero: {
      image: "/ecommerce-hero-image.jpg",
    },
    challenge:
      "The existing e-commerce platform suffered from poor user experience, slow load times, and a confusing checkout process. Customer feedback indicated frustration with navigation and mobile responsiveness. The conversion rate was 30% below industry standards, and cart abandonment was at 75%.",
    solution:
      "We conducted extensive user research and redesigned the entire platform with a mobile-first approach. Implemented a streamlined checkout process, improved search functionality, and optimized all images and assets. Built with Next.js for optimal performance and integrated advanced analytics to track user behavior.",
    process: [
      {
        title: "Research & Discovery",
        description:
          "Conducted user interviews, analyzed competitor platforms, and mapped current user journeys to identify pain points and opportunities.",
      },
      {
        title: "Design System Development",
        description:
          "Created a comprehensive design system with reusable components, ensuring consistency across all touchpoints and reducing development time.",
      },
      {
        title: "Iterative Development",
        description:
          "Built the platform in phases, continuously testing with real users and gathering feedback to refine the experience.",
      },
      {
        title: "Performance Optimization",
        description:
          "Implemented advanced caching strategies, image optimization, and code splitting to achieve sub-2-second load times.",
      },
    ],
    results: [
      {
        metric: "Conversion Rate",
        value: "+45%",
        description: "Increased from 2.3% to 3.3%",
      },
      {
        metric: "Page Load Time",
        value: "-60%",
        description: "Reduced from 5.2s to 2.1s",
      },
      {
        metric: "Cart Abandonment",
        value: "-35%",
        description: "Decreased from 75% to 49%",
      },
      {
        metric: "Mobile Traffic",
        value: "+82%",
        description: "Significant increase in mobile users",
      },
    ],
    testimonial: {
      quote:
        "The redesign exceeded our expectations. Not only did it look beautiful, but the performance improvements had an immediate impact on our bottom line.",
      author: "Sarah Johnson",
      role: "CEO, Retail Co",
    },
    gallery: [
      {
        src: "/ecommerce-desktop-view.jpg",
        alt: "Desktop homepage view",
        caption: "Clean, modern homepage design",
      },
      {
        src: "/ecommerce-mobile-view.jpg",
        alt: "Mobile responsive design",
        caption: "Optimized mobile experience",
      },
      {
        src: "/ecommerce-checkout-flow.jpg",
        alt: "Streamlined checkout process",
        caption: "Simplified 3-step checkout",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Shopify API", "Vercel", "Framer Motion"],
    nextProject: {
      slug: "3d-configurator",
      title: "3D Product Configurator",
    },
  },
  {
    id: "3",
    title: "3D Product Configurator",
    slug: "3d-configurator",
    category: "development",
    description:
      "Interactive 3D product configurator with real-time rendering, allowing customers to customize products and see changes instantly in photorealistic quality.",
    shortDescription: "Real-time 3D product customization tool",
    thumbnail: "/3d-product-visualization-interface.jpg",
    tags: ["React", "Three.js", "WebGL", "TypeScript"],
    featured: true,
    year: 2023,
    role: "Frontend Developer",
    duration: "3 months",
    github: "https://github.com/username/project",
    hero: {
      image: "/3d-configurator-hero.jpg",
    },
    challenge:
      "The client needed a way for customers to visualize customized products before purchase, reducing returns and increasing customer satisfaction. Traditional 2D images couldn't convey the full customization options available.",
    solution:
      "Developed a WebGL-based 3D configurator using React Three Fiber, allowing real-time product customization with photorealistic rendering. Implemented efficient loading strategies and fallbacks for older devices.",
    process: [
      {
        title: "3D Asset Preparation",
        description:
          "Optimized 3D models for web performance while maintaining visual quality using efficient mesh compression.",
      },
      {
        title: "Interactive Controls",
        description:
          "Built intuitive camera controls and material selector interfaces that work seamlessly across desktop and mobile.",
      },
      {
        title: "Performance Optimization",
        description:
          "Implemented progressive loading, texture streaming, and level-of-detail systems for smooth 60fps rendering.",
      },
    ],
    results: [
      {
        metric: "Product Returns",
        value: "-28%",
        description: "Fewer returns due to better expectations",
      },
      {
        metric: "Engagement Time",
        value: "+156%",
        description: "Users spend more time customizing",
      },
      {
        metric: "Configuration Completions",
        value: "+73%",
        description: "More users complete customization",
      },
    ],
    gallery: [
      {
        src: "/3d-config-interface.jpg",
        alt: "3D configurator interface",
        caption: "Intuitive material and color selection",
      },
      {
        src: "/3d-config-mobile.jpg",
        alt: "Mobile 3D experience",
        caption: "Optimized for touch interactions",
      },
    ],
    techStack: ["React", "Three.js", "React Three Fiber", "TypeScript", "Zustand", "GSAP"],
    nextProject: {
      slug: "ecommerce-platform",
      title: "E-Commerce Platform Redesign",
    },
  },
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug)
}
