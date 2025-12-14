"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import type { CaseStudy } from "@/lib/types"
import { fadeInUp, staggerContainer, scrollReveal } from "@/lib/motion"

interface CaseStudyGalleryProps {
  caseStudy: CaseStudy
}

export function CaseStudyGallery({ caseStudy }: CaseStudyGalleryProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollReveal} variants={staggerContainer} className="space-y-12">
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">Gallery</h2>
            <p className="text-muted-foreground text-lg">Visual highlights from the project</p>
          </motion.div>

          <div className="grid gap-8 max-w-6xl mx-auto">
            {caseStudy.gallery.map((item, index) => (
              <motion.div key={index} variants={fadeInUp} className="space-y-4">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                  <Image src={item.src || "/placeholder.svg"} alt={item.alt} fill className="object-cover" />
                </div>
                {item.caption && <p className="text-center text-sm text-muted-foreground">{item.caption}</p>}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
