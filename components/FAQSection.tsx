"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"

type FAQItem = {
  question: string
  answer: string
}

const defaultFAQs: FAQItem[] = [
  {
    question: "What is Auralink and how does it work?",
    answer: "Auralink is an AI-powered intelligence layer that connects all your communication tools into a unified system. It analyzes conversations in real-time to provide insights on sentiment, tone, team alignment, and collaboration patterns. Simply integrate with your existing tools and start gaining actionable insights immediately.",
  },
  {
    question: "How does Auralink protect my data?",
    answer: "All data is encrypted end-to-end and processed in compliance with enterprise-grade security standards including SOC 2 Type II, GDPR, and HIPAA. Your data is never shared with third parties, and you maintain complete control over what gets analyzed. We undergo regular third-party security audits.",
  },
  {
    question: "What integrations are supported?",
    answer: "Auralink integrates with over 50 communication tools including Slack, Microsoft Teams, Zoom, Google Meet, Notion, and many more. Our API also allows custom integrations with your proprietary systems. New integrations are added monthly based on customer feedback.",
  },
  {
    question: "Can I try Auralink before committing?",
    answer: "Absolutely. We offer a 14-day free trial on all plans with full access to features. No credit card required to start. Our team is available to provide a personalized demo and help you evaluate if Auralink is right for your organization.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "All plans include email support with a 24-hour response time. Professional plans include priority support with 4-hour response. Enterprise customers receive dedicated account management, 24/7 phone support, and custom onboarding programs.",
  },
]

type FAQSectionProps = {
  title?: string
  subtitle?: string
  faqs?: FAQItem[]
}

export const FAQSection = ({
  title = "Frequently asked questions",
  subtitle = "Everything you need to know about Auralink",
  faqs = defaultFAQs,
}: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="w-full py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Title */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4"
              >
                FAQ
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl lg:text-5xl tracking-tight text-foreground mb-4"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
              >
                {title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground"
              >
                {subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <p className="text-sm text-muted-foreground">
                  Still have questions?{" "}
                  <a href="#" className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                    Contact our team
                  </a>
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-border">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-start justify-between py-6 text-left group"
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-lg font-medium text-foreground pr-8 group-hover:text-accent transition-colors duration-200">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="flex-shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors duration-200"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-16">
                          <p className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
