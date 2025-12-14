"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, scrollReveal } from "@/lib/motion"

interface CaseStudyTestimonialProps {
  caseStudy: CaseStudy
}

export function CaseStudyTestimonial({ caseStudy }: CaseStudyTestimonialProps) {
  if (!caseStudy.testimonial) return null

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={fadeInUp} className="max-w-4xl mx-auto">
          <div className="relative p-8 lg:p-12 rounded-xl bg-card border border-border">
            <Quote className="h-12 w-12 text-accent/20 mb-6" />
            <blockquote className="text-xl lg:text-2xl font-medium leading-relaxed mb-8 text-balance">
              "{caseStudy.testimonial.quote}"
            </blockquote>
            <div className="flex items-center gap-4">
              <div>
                <div className="font-semibold">{caseStudy.testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{caseStudy.testimonial.role}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
