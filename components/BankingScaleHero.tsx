"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

type StatItem = {
  value: string
  label: string
  description: string
}

const stats: StatItem[] = [
  { value: "1B+", label: "Messages", description: "Analyzed daily" },
  { value: "99.9%", label: "Accuracy", description: "In tone detection" },
  { value: "50+", label: "Languages", description: "Supported worldwide" },
  { value: "1000+", label: "Organizations", description: "Trust Auralink" },
]

export const BankingScaleHero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="w-full py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Content */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block text-xs uppercase tracking-[0.2em] text-accent font-medium mb-6">
                Trusted at Scale
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl lg:text-5xl leading-[1.1] tracking-tight text-foreground mb-6"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
            >
              Analyzing billions of conversations daily{" "}
              <span className="text-muted-foreground">
                for the world's most sophisticated teams.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg text-muted-foreground leading-relaxed mb-8"
            >
              As the intelligence layer for modern communication, we provide real-time insights and emotional detection through our advanced AI-powered platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="group flex items-center gap-3 text-foreground hover:text-accent transition-colors duration-300">
                <span className="text-sm font-medium">Learn about our platform</span>
                <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Column - Stats Grid */}
          <div className="grid grid-cols-2 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative bg-card border border-border/50 rounded-2xl p-6 lg:p-8 hover:border-border transition-all duration-300 hover:shadow-lg hover:shadow-foreground/5"
              >
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-accent/50 group-hover:bg-accent transition-colors duration-300" />
                
                <p
                  className="text-3xl lg:text-4xl text-foreground mb-2 tracking-tight"
                  style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 500 }}
                >
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-foreground mb-1">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
