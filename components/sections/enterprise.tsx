"use client"

import React from "react"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, CheckCircle, Shield, Users, BarChart3, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const processSteps = [
  { label: "Sales call truth", icon: Users },
  { label: "Structured outputs", icon: Zap },
  { label: "CRM + Jira + Slack", icon: BarChart3 },
  { label: "Implementation clarity", icon: Shield },
]

const features = [
  "Eliminate GTM handoff gaps between Sales, CS, and Engineering",
  "Keep pipeline aligned with reality through extracted signals",
  "Automatic Jira epic and task generation from call content",
  "Enterprise-grade security and compliance",
  "Dedicated onboarding and support",
  "Custom integrations and workflows",
]

export function Enterprise() {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [pipelineHealth, setPipelineHealth] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      const stepInterval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % processSteps.length)
      }, 1500)

      const healthInterval = setInterval(() => {
        setPipelineHealth((prev) => {
          if (prev < 87) return prev + 1
          return prev
        })
      }, 30)

      return () => {
        clearInterval(stepInterval)
        clearInterval(healthInterval)
      }
    }
  }, [isVisible])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="enterprise" ref={sectionRef} className="py-32 px-6 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="relative inline-block">
              Enterprise GTM continuity
              <span className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-background/0 via-background to-background/0 animate-pulse" />
            </span>
            <br />
            <span className="text-background/70">without handoff loss.</span>
          </h2>
          <p className="text-lg md:text-xl text-background/70 max-w-3xl mx-auto leading-relaxed">
            Ashera removes the GTM handoff gap between Sales, CS, and Engineering — and keeps the pipeline aligned with reality.
          </p>
        </div>

        {/* Process Diagram */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            {processSteps.map((step, index) => (
              <div key={step.label} className="flex items-center">
                <div
                  className={`flex flex-col items-center transition-all duration-500 ${
                    activeStep === index ? "scale-110" : "opacity-50"
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-all duration-500 ${
                      activeStep === index
                        ? "bg-background text-foreground"
                        : "bg-background/20 text-background"
                    }`}
                  >
                    <step.icon className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-medium text-center max-w-[120px]">
                    {step.label}
                  </span>
                </div>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="hidden md:block w-6 h-6 text-background/40 mx-4" />
                )}
              </div>
            ))}
          </div>

          {/* Pipeline Health Gauge */}
          <div className="mt-16 max-w-md mx-auto">
            <div className="bg-background/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Pipeline Health</span>
                <span className="text-2xl font-bold">{pipelineHealth}%</span>
              </div>
              <div className="h-3 bg-background/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-300"
                  style={{ width: `${pipelineHealth}%` }}
                />
              </div>
              <p className="text-xs text-background/60 mt-3">
                Based on signals extracted from 47 calls this week
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-background/90">{feature}</span>
            </div>
          ))}
        </div>

        {/* Jira Integration Highlight */}
        <div className="mb-20 bg-background/10 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Jira-ready outputs
              </h3>
              <p className="text-background/70 mb-6 leading-relaxed">
                Every call generates structured outputs ready for Jira — epics, tasks, and acceptance criteria based on what was actually discussed.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>Automatic epic creation</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>Task breakdown with acceptance criteria</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>Links to call recordings and reports</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded bg-blue-500 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">J</span>
                </div>
                <span className="font-medium">ACME-123</span>
              </div>
              <p className="font-semibold mb-3">ACME Onboarding Implementation</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-background/70">ACME-124: Send compliance docs</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-background/20" />
                  <span className="text-background/70">ACME-125: Schedule CTO review</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-background/20" />
                  <span className="text-background/70">ACME-126: Technical deep-dive</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Talk to us
          </h3>
          <p className="text-background/70 mb-8">
            See how Ashera can transform your GTM operations.
          </p>

          {submitted ? (
            <div className="bg-green-500/20 rounded-2xl p-8 animate-fade-in">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <p className="font-semibold text-lg mb-2">Thank you!</p>
              <p className="text-background/70">{"We'll be in touch within 24 hours."}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-background/10 border-background/20 text-background placeholder:text-background/50 h-14 rounded-full px-6 text-base"
              />
              <Button
                type="submit"
                className="bg-background text-foreground hover:bg-background/90 h-14 px-8 rounded-full font-medium text-base"
              >
                Request enterprise demo
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
