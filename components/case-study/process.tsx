"use client"

import { motion } from "framer-motion"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"

interface CaseStudyProcessProps {
  caseStudy: CaseStudy
}

export function CaseStudyProcess({ caseStudy }: CaseStudyProcessProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={staggerContainer} className="max-w-4xl mx-auto space-y-12">
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">Process</h2>
            <p className="text-muted-foreground text-lg">How we approached the project</p>
          </motion.div>

          <div className="space-y-8">
            {caseStudy.process.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="flex gap-6 p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
