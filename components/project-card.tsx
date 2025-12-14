"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Github, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/case-study/${project.slug}`}>
      <Card
        className="group overflow-hidden border-border/50 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 transition-all duration-500 h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-0 flex flex-col h-full">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <Image
              src={project.thumbnail || "/placeholder.svg"}
              alt={project.title}
              fill
              className={cn(
                "object-cover transition-all duration-700",
                isHovered ? "scale-110 brightness-75" : "scale-100 brightness-100",
              )}
            />

            {/* Overlay on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent flex items-end p-6"
            >
              <div className="flex gap-2">
                {project.link && (
                  <Button
                    size="sm"
                    variant="secondary"
                    className="backdrop-blur-sm"
                    asChild
                    onClick={(e) => {
                      e.preventDefault()
                      window.open(project.link!.url, "_blank")
                    }}
                  >
                    <div>
                      <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                      {project.link.label}
                    </div>
                  </Button>
                )}
                {project.github && (
                  <Button
                    size="sm"
                    variant="secondary"
                    className="backdrop-blur-sm"
                    asChild
                    onClick={(e) => {
                      e.preventDefault()
                      window.open(project.github!, "_blank")
                    }}
                  >
                    <div>
                      <Github className="h-3.5 w-3.5" />
                    </div>
                  </Button>
                )}
              </div>
            </motion.div>

            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="backdrop-blur-sm bg-background/90 border border-border/50">
                {project.category}
              </Badge>
            </div>
          </div>

          <div className="p-6 space-y-4 flex-1 flex flex-col">
            <div className="space-y-3 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xl font-bold group-hover:text-accent transition-colors duration-300 text-balance leading-tight">
                  {project.title}
                </h3>
                <motion.div animate={isHovered ? { x: 4, y: -4 } : { x: 0, y: 0 }} transition={{ duration: 0.3 }}>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                </motion.div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{project.shortDescription}</p>
            </div>

            {/* Meta info */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
              <span>{project.year}</span>
              <span>•</span>
              <span>{project.role}</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
              {project.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs font-medium">
                  {tag}
                </Badge>
              ))}
              {project.tags.length > 3 && (
                <Badge variant="outline" className="text-xs font-medium bg-muted">
                  +{project.tags.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
