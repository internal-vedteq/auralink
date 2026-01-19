"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

type PlanLevel = "starter" | "pro" | "enterprise"

interface PricingPlan {
  name: string
  level: PlanLevel
  description: string
  price: { monthly: number; yearly: number }
  features: string[]
  popular?: boolean
}

const plans: PricingPlan[] = [
  {
    name: "Starter",
    level: "starter",
    description: "Perfect for small teams getting started",
    price: { monthly: 29, yearly: 290 },
    features: [
      "Up to 10,000 messages/month",
      "Basic sentiment detection",
      "5 team members",
      "Email support",
      "Standard API access",
    ],
  },
  {
    name: "Professional",
    level: "pro",
    description: "For growing teams that need more",
    price: { monthly: 99, yearly: 990 },
    popular: true,
    features: [
      "Up to 100,000 messages/month",
      "Advanced emotional intelligence",
      "Unlimited team members",
      "Priority support",
      "Multi-language support (50+)",
      "Custom integrations",
    ],
  },
  {
    name: "Enterprise",
    level: "enterprise",
    description: "For organizations at scale",
    price: { monthly: 299, yearly: 2990 },
    features: [
      "Unlimited messages",
      "Custom AI model training",
      "Dedicated account manager",
      "24/7 phone support",
      "On-premise deployment",
      "SLA guarantee",
      "Security audit reports",
    ],
  },
]

export function PricingSection() {
  const [isYearly, setIsYearly] = React.useState(false)

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4"
          >
            Pricing
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl tracking-tight text-foreground mb-6"
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 400 }}
          >
            Simple, transparent pricing
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Choose the plan that fits your team. All plans include a 14-day free trial.
          </motion.p>
        </div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-1 bg-card border border-border rounded-full p-1">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                !isYearly
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                isYearly
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Yearly
              <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">-17%</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className={cn(
                "relative bg-card border rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-foreground/5",
                plan.popular
                  ? "border-foreground shadow-lg"
                  : "border-border hover:border-foreground/20"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-foreground text-background px-4 py-1.5 rounded-full text-xs font-medium">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-medium text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-4xl lg:text-5xl text-foreground"
                    style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontWeight: 500 }}
                  >
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-muted-foreground">/{isYearly ? "year" : "month"}</span>
                </div>
              </div>

              <button
                className={cn(
                  "w-full py-3 rounded-full text-sm font-medium transition-all duration-300 mb-8",
                  plan.popular
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                )}
              >
                Start free trial
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Need a custom solution?{" "}
            <a href="#" className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
              Contact our sales team
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
