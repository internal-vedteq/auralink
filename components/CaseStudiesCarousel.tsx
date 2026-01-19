"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

type CaseStudy = {
  id: string
  company: string
  title: string
  quote: string
  attribution: string
  role: string
  metrics: { label: string; value: string }[]
}

const caseStudies: CaseStudy[] = [
  {
    id: "clandestine",
    company: "Clandestine",
    title: "Understanding team collaboration in real-time",
    quote: "Auralink gives us clarity on team alignment we never had before. It's transformed how we operate.",
    attribution: "Marie Chen",
    role: "Head of Operations",
    metrics: [
      { label: "Team Alignment", value: "96%" },
      { label: "Response Time", value: "-40%" },
      { label: "Engagement", value: "+85%" },
    ],
  },
  {
    id: "cloudwatch",
    company: "Cloudwatch",
    title: "Monitoring cross-functional team dynamics globally",
    quote: "With Auralink, we can see collaboration patterns that directly impact our product velocity.",
    attribution: "Sarah Chen",
    role: "VP Engineering",
    metrics: [
      { label: "Productivity", value: "+60%" },
      { label: "Meeting Efficiency", value: "+45%" },
      { label: "Team Sync", value: "94%" },
    ],
  },
  {
    id: "eightball",
    company: "EightBall",
    title: "Tracking team health and async communication",
    quote: "Auralink transformed how we understand our remote-first culture. Essential for modern teams.",
    attribution: "Karri Saarinen",
    role: "Co-founder",
    metrics: [
      { label: "Async Quality", value: "+70%" },
      { label: "Team Health", value: "92%" },
      { label: "Clarity", value: "+55%" },
    ],
  },
  {
    id: "coreos",
    company: "CoreOS",
    title: "Keeping design and engineering in perfect sync",
    quote: "The sentiment analysis helps us identify friction points before they become blockers.",
    attribution: "Noah Levin",
    role: "VP Engineering",
    metrics: [
      { label: "Friction Points", value: "-65%" },
      { label: "Sprint Velocity", value: "+40%" },
      { label: "Alignment", value: "98%" },
    ],
  },
]

export const CaseStudiesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length)
  }

  const currentStudy = caseStudies[currentIndex]

  return (
    <section className="w-full py-24 lg:py-32 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs uppercase tracking-[0.2em] text-background/60 font-medium mb-4"
            >
              Case Studies
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl tracking-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
            >
              Trusted by industry leaders
            </motion.h2>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center hover:border-background/40 hover:bg-background/5 transition-all duration-300"
              aria-label="Previous case study"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center hover:border-background/40 hover:bg-background/5 transition-all duration-300"
              aria-label="Next case study"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Case Study Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStudy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Left - Quote & Attribution */}
            <div className="flex flex-col justify-center">
              <div className="mb-8">
                <Quote className="w-10 h-10 text-background/20 mb-6" />
                <p
                  className="text-2xl lg:text-3xl leading-relaxed mb-8 text-background/90"
                  style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
                >
                  {currentStudy.quote}
                </p>
                <div>
                  <p className="text-lg font-medium text-background">{currentStudy.attribution}</p>
                  <p className="text-sm text-background/60">{currentStudy.role}, {currentStudy.company}</p>
                </div>
              </div>

              {/* Progress Indicators */}
              <div className="flex items-center gap-2 mt-auto pt-8 border-t border-background/10">
                {caseStudies.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "w-8 bg-background" : "w-2 bg-background/30 hover:bg-background/50"
                    }`}
                    aria-label={`Go to case study ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Right - Metrics Card */}
            <div className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-8 lg:p-10">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-background/10">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-background/50 mb-1">Company</p>
                  <p className="text-xl font-medium">{currentStudy.company}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-background/10 flex items-center justify-center">
                  <span className="text-lg font-medium">{currentStudy.company[0]}</span>
                </div>
              </div>

              <p className="text-background/80 mb-8">{currentStudy.title}</p>

              <div className="grid grid-cols-3 gap-6">
                {currentStudy.metrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <p
                      className="text-2xl lg:text-3xl text-background mb-1"
                      style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 500 }}
                    >
                      {metric.value}
                    </p>
                    <p className="text-xs text-background/50">{metric.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
