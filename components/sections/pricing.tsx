"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "$15",
    period: "/month",
    description: "Individual workflows + standard integrations",
    features: [
      "5 meetings per month",
      "Basic integrations (Calendar, CRM)",
      "Post-call reports",
      "Slack notifications",
      "Email support",
    ],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$25",
    period: "/month",
    description: "More runs + advanced workflows + priority integrations",
    features: [
      "Unlimited meetings",
      "All integrations (Jira, Notion, etc.)",
      "Real-time copilot briefs",
      "Slack query feature",
      "Advanced analytics",
      "Priority support",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Custom",
    price: "Contact us",
    period: "",
    description: "Need a specific integration? We can add it.",
    features: [
      "Everything in Pro",
      "Custom integrations",
      "Dedicated onboarding",
      "SLA guarantees",
      "Custom workflows",
      "Dedicated support",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
]

export function Pricing() {
  const scrollToEnterprise = () => {
    const element = document.querySelector("#enterprise")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Simple pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            Start with a 7-day free trial. No credit card required.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                plan.highlight
                  ? "bg-foreground text-background shadow-2xl ring-4 ring-foreground/20"
                  : "glass-card"
              }`}
            >
              <div className="mb-6">
                <h3 className={`text-xl font-semibold mb-2 ${plan.highlight ? "text-background" : "text-foreground"}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-background" : "text-foreground"}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={plan.highlight ? "text-background/70" : "text-muted-foreground"}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className={`text-sm ${plan.highlight ? "text-background/80" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? "text-background" : "text-green-500"}`} />
                    <span className={`text-sm ${plan.highlight ? "text-background/90" : "text-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={plan.name === "Custom" ? scrollToEnterprise : undefined}
                className={`w-full py-6 rounded-full font-medium ${
                  plan.highlight
                    ? "bg-background text-foreground hover:bg-background/90"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          7-day free trial for all plans. Cancel anytime.
        </p>
      </div>
    </section>
  )
}
