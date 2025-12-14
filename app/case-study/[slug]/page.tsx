import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getCaseStudyBySlug, caseStudies } from "@/lib/data/case-studies"
import { CaseStudyHero } from "@/components/case-study/hero"
import { CaseStudyOverview } from "@/components/case-study/overview"
import { CaseStudyProcess } from "@/components/case-study/process"
import { CaseStudyResults } from "@/components/case-study/results"
import { CaseStudyGallery } from "@/components/case-study/gallery"
import { CaseStudyTestimonial } from "@/components/case-study/testimonial"
import { CaseStudyNextProject } from "@/components/case-study/next-project"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface CaseStudyPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }))
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const caseStudy = getCaseStudyBySlug(slug)

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    }
  }

  return {
    title: `${caseStudy.title} | Case Study`,
    description: caseStudy.description,
    openGraph: {
      title: caseStudy.title,
      description: caseStudy.description,
      images: [caseStudy.hero.image],
    },
  }
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const caseStudy = getCaseStudyBySlug(slug)

  if (!caseStudy) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <CaseStudyHero caseStudy={caseStudy} />
      <CaseStudyOverview caseStudy={caseStudy} />
      <CaseStudyProcess caseStudy={caseStudy} />
      <CaseStudyResults caseStudy={caseStudy} />
      {caseStudy.gallery && caseStudy.gallery.length > 0 && <CaseStudyGallery caseStudy={caseStudy} />}
      {caseStudy.testimonial && <CaseStudyTestimonial caseStudy={caseStudy} />}
      {caseStudy.nextProject && <CaseStudyNextProject caseStudy={caseStudy} />}
      <Footer />
    </main>
  )
}
