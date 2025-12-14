"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, scrollReveal } from "@/lib/motion"

interface CaseStudyNextProjectProps {
  caseStudy: CaseStudy
}

export function CaseStudyNextProject({ caseStudy }: CaseStudyNextProjectProps) {
  if (!caseStudy.nextProject) return null

  return (
    <section className="py-16 lg:py-24 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={fadeInUp} className="max-w-4xl mx-auto text-center space-y-6">
          <div className="text-sm font-medium text-muted-foreground">Next Case Study</div>
          <h2 className="text-3xl lg:text-4xl font-bold">{caseStudy.nextProject.title}</h2>
          <Button size="lg" asChild>
            <Link href={`/case-study/${caseStudy.nextProject.slug}`}>
              View Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
