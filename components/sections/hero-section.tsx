"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const [isMobile, setIsMobile] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Mouse tracking for 3D effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth spring animations
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), {
    stiffness: 100,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), {
    stiffness: 100,
    damping: 30,
  })

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile || !containerRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return

      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)

      mouseX.set(x)
      mouseY.set(y)
    }

    const handleMouseLeave = () => {
      mouseX.set(0)
      mouseY.set(0)
    }

    const container = containerRef.current
    container.addEventListener("mousemove", handleMouseMove)
    container.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      container.removeEventListener("mousemove", handleMouseMove)
      container.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [isMobile, mouseX, mouseY])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* <div className="absolute inset-0 -z-5 opacity-40">
        <Suspense fallback={null}>
          <FloatingSphere />
        </Suspense>
      </div> */}

      <motion.div
        className="absolute top-[20%] left-[15%] w-[500px] h-[500px] bg-accent/8 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[20%] right-[15%] w-[600px] h-[600px] bg-chart-1/8 rounded-full blur-3xl"
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10" ref={containerRef}>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="space-y-8">
            {/* Name and Title */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                <span className="block text-balance">Ilyes Souidi</span>
                <span className="block bg-gradient-to-r from-accent via-chart-1 to-accent bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] mt-2">
                  Developer & Designer
                </span>
              </h1>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-sm font-medium text-foreground backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-accent" />
                Tunisia
              </div>

              {/* Description */}
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
                A creative technologist who bridges the gap between stunning visual design and powerful web development.
                Specializing in crafting digital experiences that seamlessly blend artistry with cutting-edge
                technology, bringing ideas to life through elegant code and thoughtful design.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button size="lg" className="group min-w-[160px]" asChild>
                <a href="#work">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="min-w-[160px] bg-transparent" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              {[
                { value: "10+", label: "Projects" },
                { value: "4+", label: "Years Exp." },
                { value: "10+", label: "Clients" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="space-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg aspect-square">
              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-32 h-32 bg-chart-1/20 rounded-full blur-2xl"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />

              {/* Profile Image Container with 3D Effect */}
              <motion.div
                className="relative w-full h-full"
                style={{
                  rotateX: isMobile ? 0 : rotateX,
                  rotateY: isMobile ? 0 : rotateY,
                  transformStyle: "preserve-3d",
                  perspective: 1000,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {/* Floating Animation for Mobile */}
                <motion.div
                  className="w-full h-full"
                  animate={
                    isMobile
                      ? {
                          y: [0, -10, 0],
                        }
                      : {}
                  }
                  transition={
                    isMobile
                      ? {
                          duration: 3,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }
                      : {}
                  }
                >
                  {/* Image with Border and Shadow */}
                  <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-border/50 bg-muted shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-chart-1/10" />
                    <img
                      src="/Gemini_Generated_Image_vlas4svlas4svlas.png"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Depth Layer for 3D Effect */}
                  {!isMobile && (
                    <motion.div
                      className="absolute inset-0 rounded-3xl border-2 border-accent/20 pointer-events-none"
                      style={{
                        translateZ: -20,
                      }}
                    />
                  )}
                </motion.div>
              </motion.div>

              {/* Accent Badge */}
              <motion.div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-background border-2 border-border shadow-xl backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <span className="text-sm font-medium bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">
                  Available for Projects
                </span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-2 bg-accent rounded-full mt-2"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Scroll to explore</span>
        </motion.div>
      </motion.div>
    </section>
  )
}
