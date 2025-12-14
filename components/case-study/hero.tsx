"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"

interface CaseStudyHeroProps {
  caseStudy: CaseStudy
}

export function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-12">
          {/* Back button */}
          <motion.div variants={fadeInUp}>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/#work">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Projects
              </Link>
            </Button>
          </motion.div>

          {/* Header */}
          <div className="max-w-4xl space-y-8">
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
              {caseStudy.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance"
            >
              {caseStudy.title}
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground leading-relaxed">
              {caseStudy.description}
            </motion.p>

            {/* Meta info */}
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border"
            >
              <div>
                <div className="text-sm text-muted-foreground mb-1">Role</div>
                <div className="font-medium">{caseStudy.role}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Year</div>
                <div className="font-medium">{caseStudy.year}</div>
              </div>
              {caseStudy.duration && (
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Duration</div>
                  <div className="font-medium">{caseStudy.duration}</div>
                </div>
              )}
              {caseStudy.client && (
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Client</div>
                  <div className="font-medium">{caseStudy.client}</div>
                </div>
              )}
            </motion.div>

            {/* Links */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              {caseStudy.link && (
                <Button asChild>
                  <Link href={caseStudy.link.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {caseStudy.link.label}
                  </Link>
                </Button>
              )}
              {caseStudy.github && (
                <Button variant="outline" asChild>
                  <Link href={caseStudy.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                  </Link>
                </Button>
              )}
            </motion.div>
          </div>

          {/* Hero image */}
          <motion.div variants={fadeInUp} className="relative aspect-video rounded-xl overflow-hidden bg-muted">
            <Image
              src={caseStudy.hero.image || "/placeholder.svg"}
              alt={caseStudy.title}
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
