"use client"

import { motion } from "framer-motion"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"
import { Card, CardContent } from "@/components/ui/card"

interface CaseStudyResultsProps {
  caseStudy: CaseStudy
}

export function CaseStudyResults({ caseStudy }: CaseStudyResultsProps) {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={staggerContainer} className="space-y-12">
          <motion.div variants={fadeInUp} className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold">Results</h2>
            <p className="text-muted-foreground text-lg">Measurable impact and outcomes</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {caseStudy.results.map((result, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full text-center">
                  <CardContent className="pt-6 space-y-2">
                    <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-br from-accent to-chart-1 bg-clip-text text-transparent">
                      {result.value}
                    </div>
                    <div className="font-semibold">{result.metric}</div>
                    <div className="text-sm text-muted-foreground">{result.description}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Tech stack */}
          {caseStudy.techStack && (
            <motion.div variants={fadeInUp} className="max-w-4xl mx-auto pt-12 border-t border-border">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold">Technology Stack</h3>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {caseStudy.techStack.map((tech) => (
                  <div
                    key={tech}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
