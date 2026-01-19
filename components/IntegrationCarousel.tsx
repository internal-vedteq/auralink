"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

type IntegrationApp = {
  name: string
  logo: string
}

const integrationApps: IntegrationApp[] = [
  { name: "Slack", logo: "/placeholder-logo.svg" },
  { name: "Zoom", logo: "/placeholder-logo.svg" },
  { name: "Notion", logo: "/placeholder-logo.svg" },
  { name: "Google Meet", logo: "/placeholder-logo.svg" },
  { name: "Teams", logo: "/placeholder-logo.svg" },
  { name: "Discord", logo: "/placeholder-logo.svg" },
  { name: "Linear", logo: "/placeholder-logo.svg" },
]

export const IntegrationCarousel = () => {
  const topRowRef = useRef<HTMLDivElement>(null)
  const bottomRowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let topAnimationId: number
    let bottomAnimationId: number
    let topPosition = 0
    let bottomPosition = 0

    const animateTopRow = () => {
      if (topRowRef.current) {
        topPosition -= 0.3
        if (Math.abs(topPosition) >= topRowRef.current.scrollWidth / 2) {
          topPosition = 0
        }
        topRowRef.current.style.transform = `translateX(${topPosition}px)`
      }
      topAnimationId = requestAnimationFrame(animateTopRow)
    }

    const animateBottomRow = () => {
      if (bottomRowRef.current) {
        bottomPosition += 0.4
        if (bottomPosition >= bottomRowRef.current.scrollWidth / 2) {
          bottomPosition = 0
        }
        bottomRowRef.current.style.transform = `translateX(${-bottomPosition}px)`
      }
      bottomAnimationId = requestAnimationFrame(animateBottomRow)
    }

    topAnimationId = requestAnimationFrame(animateTopRow)
    bottomAnimationId = requestAnimationFrame(animateBottomRow)

    return () => {
      cancelAnimationFrame(topAnimationId)
      cancelAnimationFrame(bottomAnimationId)
    }
  }, [])

  return (
    <section className="w-full py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4"
        >
          Integrations
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl lg:text-5xl tracking-tight text-foreground mb-6"
          style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
        >
          Seamlessly connects with your entire stack
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Connect Auralink to Slack, Zoom, Notion, Google Meet, and dozens of others to analyze communication seamlessly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors duration-300"
          >
            <span>Explore all integrations</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-40 lg:w-60 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-40 lg:w-60 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Top Row */}
        <div className="mb-6 overflow-visible">
          <div
            ref={topRowRef}
            className="flex items-center gap-6 whitespace-nowrap"
            style={{ willChange: "transform" }}
          >
            {[...integrationApps, ...integrationApps, ...integrationApps].map((app, index) => (
              <div
                key={`top-${index}`}
                className="flex-shrink-0 w-20 h-20 lg:w-24 lg:h-24 bg-card border border-border/50 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md hover:border-border transition-all duration-300"
              >
                <img
                  src={app.logo || "/placeholder.svg"}
                  alt={app.name}
                  className="w-10 h-10 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="overflow-visible">
          <div
            ref={bottomRowRef}
            className="flex items-center gap-6 whitespace-nowrap"
            style={{ willChange: "transform" }}
          >
            {[...integrationApps.slice(3), ...integrationApps, ...integrationApps.slice(0, 4)].map((app, index) => (
              <div
                key={`bottom-${index}`}
                className="flex-shrink-0 w-20 h-20 lg:w-24 lg:h-24 bg-card border border-border/50 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md hover:border-border transition-all duration-300"
              >
                <img
                  src={app.logo || "/placeholder.svg"}
                  alt={app.name}
                  className="w-10 h-10 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
