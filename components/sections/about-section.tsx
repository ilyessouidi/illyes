"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Download, Code2, Palette, Zap, Users } from "lucide-react"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const highlights = [
  {
    icon: Code2,
    title: "Technical Excellence",
    description: "Deep expertise in React, Next.js, TypeScript, and modern web technologies",
  },
  {
    icon: Palette,
    title: "Design Mastery",
    description: "Skilled in UI/UX design, brand identity, and creating cohesive design systems",
  },
  {
    icon: Zap,
    title: "Performance Focus",
    description: "Obsessed with optimization, accessibility, and delivering exceptional user experiences",
  },
  {
    icon: Users,
    title: "Client Success",
    description: "30+ satisfied clients across startups, agencies, and Fortune 500 companies",
  },
]

const journey = [
  {
    year: "2019",
    phase: "Design Beginnings",
    role: "UI/UX Designer",
    company: "Creative Studio",
    description: "Started designing user interfaces, learning the principles of visual design and user psychology.",
    skills: ["Figma", "Adobe XD", "UI Design"],
  },
  {
    year: "2020",
    phase: "Code Integration",
    role: "Frontend Developer",
    company: "Digital Agency Co",
    description: "Bridged design and code, bringing designs to life with HTML, CSS, and JavaScript.",
    skills: ["React", "CSS", "JavaScript"],
  },
  {
    year: "2022",
    phase: "Full-Stack Fusion",
    role: "Lead Developer & Designer",
    company: "Tech Startup Inc",
    description: "Combined both disciplines, architecting complete solutions from concept to deployment.",
    skills: ["Next.js", "TypeScript", "3D Graphics"],
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={staggerContainer} className="space-y-20">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <motion.div variants={fadeInUp} className="inline-block">
              <span className="text-sm font-medium text-accent uppercase tracking-wider">About Me</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              From Design to Development
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed text-balance">
              A journey of continuous learning, blending creative vision with technical execution
            </motion.p>
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* Image with decorative elements */}
            <motion.div variants={fadeInUp} className="relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
                <Image
                  src="/professional-portrait-workspace.jpg"
                  alt="Professional portrait"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-chart-1/20 rounded-full blur-2xl" />
            </motion.div>

            {/* Content */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                My journey started with a simple question:{" "}
                <span className="font-medium text-foreground">"What makes a digital product feel alive?"</span>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From my first Photoshop mockup to writing production-grade code, I've always been fascinated by the
                intersection of aesthetics and functionality. Over the years, I've learned that the best digital
                products don't just look good or work well—they do both seamlessly.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, I architect complete solutions that span from brand identity and interface design to scalable
                backend systems and interactive 3D experiences. This dual expertise allows me to see projects
                holistically and deliver cohesive, polished results.
              </p>
              <Button variant="default" size="lg" className="group">
                <Download className="h-4 w-4 mr-2 transition-transform group-hover:translate-y-0.5" />
                Download Resume
              </Button>
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-accent/50 transition-colors">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/10 to-chart-1/10 flex items-center justify-center">
                        <highlight.icon className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-semibold text-lg text-balance">{highlight.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <h3 className="text-3xl font-bold">My Journey</h3>
              <p className="text-muted-foreground">Evolution from designer to full-stack developer</p>
            </div>
            <div className="relative space-y-12">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-chart-1 to-accent hidden md:block" />

              {journey.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <Card className="border-border/50">
                    <CardContent className="p-6 md:p-8">
                      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                        {/* Year marker */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-chart-1/20 flex items-center justify-center border-2 border-background">
                              <span className="text-xl font-bold">{milestone.year}</span>
                            </div>
                            {/* Dot on timeline */}
                            <div className="absolute left-[calc(100%+1rem)] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-accent to-chart-1 border-4 border-background hidden md:block" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-4">
                          <div className="space-y-2">
                            <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider">
                              {milestone.phase}
                            </div>
                            <h4 className="text-xl font-bold">{milestone.role}</h4>
                            <p className="text-sm font-medium text-accent">{milestone.company}</p>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {milestone.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 rounded-full bg-muted text-xs font-medium border border-border"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
