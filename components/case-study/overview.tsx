"use client"

import { motion } from "framer-motion"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"

interface CaseStudyOverviewProps {
  caseStudy: CaseStudy
}

export function CaseStudyOverview({ caseStudy }: CaseStudyOverviewProps) {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...scrollReveal}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto"
        >
          {/* Challenge */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <h2 className="text-2xl lg:text-3xl font-bold">The Challenge</h2>
            <p className="text-muted-foreground leading-relaxed text-pretty">{caseStudy.challenge}</p>
          </motion.div>

          {/* Solution */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <h2 className="text-2xl lg:text-3xl font-bold">The Solution</h2>
            <p className="text-muted-foreground leading-relaxed text-pretty">{caseStudy.solution}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
