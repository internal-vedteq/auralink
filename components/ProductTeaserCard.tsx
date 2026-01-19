"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

type ProductTeaserCardProps = {
  headline?: string
  subheadline?: string
  primaryButtonText?: string
  primaryButtonHref?: string
  secondaryButtonText?: string
  secondaryButtonHref?: string
}

export const ProductTeaserCard = (props: ProductTeaserCardProps) => {
  const {
    headline = "Optimal organization meets exquisite design",
    subheadline = "Transform your communication into functional works of art with Auralink's custom intelligence solutions.",
    primaryButtonText = "Get Started",
    primaryButtonHref = "#",
    secondaryButtonText = "Learn Our Story",
    secondaryButtonHref = "#",
  } = props

  return (
    <section className="w-full min-h-screen flex flex-col justify-center px-6 lg:px-8 pt-32 pb-20 bg-background">
      <div className="max-w-7xl mx-auto w-full">
        {/* Main Content */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-foreground mb-8"
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
          >
            <span className="text-balance">{headline}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed"
          >
            {subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href={primaryButtonHref}
              onClick={(e) => e.preventDefault()}
              className="group relative overflow-hidden bg-foreground text-background px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:shadow-xl hover:shadow-foreground/10 flex items-center gap-2"
            >
              <span className="relative z-10">{primaryButtonText}</span>
              <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="absolute inset-0 bg-accent/0 group-hover:bg-accent/100 transition-colors duration-300" />
            </a>
            <a
              href={secondaryButtonHref}
              onClick={(e) => e.preventDefault()}
              className="group flex items-center gap-2 px-8 py-4 text-base font-medium text-foreground hover:text-muted-foreground transition-colors duration-300"
            >
              <span>{secondaryButtonText}</span>
              <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors duration-300">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </motion.div>
        </div>

        {/* Visual Element - Premium Image Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 lg:mt-28"
        >
          <div className="relative max-w-3xl mx-auto">
            {/* Main Image Container */}
            <div
              className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-foreground/5"
              style={{
                backgroundImage: "url(https://storage.googleapis.com/storage.magicpath.ai/user/282171029206482944/assets/882ef3dd-3459-4fd8-a939-52ceada51d5c.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            
            {/* Floating Labels */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -left-4 lg:-left-12 top-1/4 bg-card/95 backdrop-blur-sm border border-border/50 rounded-xl px-5 py-3 shadow-lg"
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Live Analysis</p>
              <p className="text-sm font-medium text-foreground">1.4B+ messages daily</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -right-4 lg:-right-12 bottom-1/4 bg-card/95 backdrop-blur-sm border border-border/50 rounded-xl px-5 py-3 shadow-lg"
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Accuracy</p>
              <p className="text-sm font-medium text-foreground">99.9% detection rate</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
