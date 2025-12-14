"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"
import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/data/projects"
import { Button } from "@/components/ui/button"

type FilterType = "all" | "development" | "design" | "both"

const filters: { label: string; value: FilterType; description: string }[] = [
  { label: "All Work", value: "all", description: "Every project" },
  { label: "Development", value: "development", description: "Code-focused" },
  { label: "Design", value: "design", description: "Visual work" },
  { label: "Full-Stack", value: "both", description: "End-to-end" },
]

export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "all") return true
    return project.category === activeFilter
  })

  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={staggerContainer} className="space-y-16">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <motion.div variants={fadeInUp} className="inline-block">
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Portfolio</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              Selected Work
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed text-balance">
              Quality over quantity. Each project showcases the seamless blend of creative design and technical
              execution.
            </motion.p>
          </div>

          <motion.div variants={fadeInUp} className="flex justify-center">
            <div className="inline-flex flex-wrap items-center gap-3 p-2 rounded-2xl bg-muted/50 border border-border/50">
              {filters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={activeFilter === filter.value ? "default" : "ghost"}
                  size="default"
                  onClick={() => setActiveFilter(filter.value)}
                  className="relative group transition-all"
                >
                  <span className="relative z-10">{filter.label}</span>
                  {activeFilter === filter.value && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-accent rounded-lg"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Button>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="text-center">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredProjects.length}</span>{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    layout: { type: "spring", bounce: 0.2, duration: 0.6 },
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 space-y-4">
              <p className="text-lg text-muted-foreground">No projects found in this category.</p>
              <Button variant="outline" onClick={() => setActiveFilter("all")}>
                View All Projects
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
