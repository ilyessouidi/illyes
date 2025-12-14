"use client"

import { Suspense } from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"
import { InteractiveCube } from "@/components/3d/interactive-cube"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    name: "Development",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Python", "SQL"],
  },
  {
    name: "Design",
    skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "After Effects"],
  },
  {
    name: "3D & Animation",
    skills: ["Three.js", "WebGL", "Blender", "Framer Motion"],
  },
]

export function Skills3DSection() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={staggerContainer} className="space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <motion.div variants={fadeInUp} className="inline-block">
              <span className="text-sm font-medium text-accent">Skills & Tools</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              Technical Expertise
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              A diverse skill set spanning development, design, and interactive 3D experiences
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* 3D Interactive Element */}
            <motion.div variants={fadeInUp} className="relative aspect-square rounded-xl overflow-hidden">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center bg-muted rounded-xl">
                    <div className="text-muted-foreground">Loading 3D...</div>
                  </div>
                }
              >
                <InteractiveCube />
              </Suspense>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-sm text-muted-foreground bg-background/80 backdrop-blur-sm py-2 px-4 rounded-lg">
                  Click and drag to interact
                </p>
              </div>
            </motion.div>

            {/* Skills List */}
            <motion.div variants={fadeInUp} className="space-y-8">
              {skillCategories.map((category) => (
                <div key={category.name} className="space-y-4">
                  <h3 className="text-xl font-semibold">{category.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
