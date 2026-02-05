"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, MessageSquare, FileText, Zap } from "lucide-react"

const stages = [
  { id: "meeting", label: "Live Meeting" },
  { id: "copilot", label: "Copilot Brief" },
  { id: "report", label: "Post-Call Report" },
  { id: "sync", label: "Tool Sync" },
]

export function Hero() {
  const [activeStage, setActiveStage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white pointer-events-none" />
      
      {/* Content */}
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-8 text-balance animate-fade-up">
          GTM operations,
          <br />
          run by AI.
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Ashera joins your live meetings, briefs the rep in real time, generates post-call reports, and syncs structured outputs to your tools.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <Button
            onClick={() => scrollToSection("#how-it-works")}
            className="bg-foreground text-background hover:bg-foreground/90 px-8 py-6 rounded-full text-lg font-medium"
          >
            See how it works
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            onClick={() => scrollToSection("#enterprise")}
            variant="outline"
            className="border-foreground/20 hover:bg-foreground/5 px-8 py-6 rounded-full text-lg font-medium"
          >
            Enterprise
          </Button>
        </div>
      </div>

      {/* Animated Hero Visual */}
      <div className="mt-20 w-full max-w-5xl mx-auto relative z-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <div className="glass-card rounded-3xl p-8 md:p-12">
          {/* Stage Indicators */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {stages.map((stage, index) => (
              <div key={stage.id} className="flex items-center">
                <div
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-500 ${
                    activeStage === index
                      ? "bg-foreground text-background"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {stage.label}
                </div>
                {index < stages.length - 1 && (
                  <div className="w-8 h-0.5 bg-border mx-2" />
                )}
              </div>
            ))}
          </div>

          {/* Animation Container */}
          <div className="relative h-[300px] md:h-[400px] bg-secondary/50 rounded-2xl overflow-hidden">
            {/* Stage 0: Live Meeting */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                activeStage === 0 ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <div className="w-full max-w-lg p-6">
                <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium">JD</div>
                    <div>
                      <p className="font-medium text-sm">John from ACME</p>
                      <p className="text-xs text-muted-foreground">Speaking...</p>
                    </div>
                    <div className="ml-auto flex gap-1">
                      <div className="w-1 h-4 bg-green-500 rounded-full animate-pulse" />
                      <div className="w-1 h-6 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
                      <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground italic">{'"We need to run this through our security review before proceeding..."'}</p>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center">
                    <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                  <span className="text-sm text-muted-foreground">Meeting in progress</span>
                </div>
              </div>
            </div>

            {/* Stage 1: Copilot Brief */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                activeStage === 1 ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <div className="w-full max-w-lg p-6">
                <div className="bg-white rounded-xl shadow-lg p-4 border-l-4 border-foreground">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="w-4 h-4 text-foreground" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Ashera Copilot</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 animate-slide-in-right">
                      <Zap className="w-4 h-4 text-amber-500 mt-0.5" />
                      <p className="text-sm"><span className="font-medium">Objection detected:</span> Security review</p>
                    </div>
                    <div className="flex items-start gap-2 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
                      <Zap className="w-4 h-4 text-blue-500 mt-0.5" />
                      <p className="text-sm"><span className="font-medium">Decision maker mentioned:</span> Head of RevOps</p>
                    </div>
                    <div className="flex items-start gap-2 animate-slide-in-right" style={{ animationDelay: "0.4s" }}>
                      <Zap className="w-4 h-4 text-green-500 mt-0.5" />
                      <p className="text-sm"><span className="font-medium">Suggested next step:</span> Book technical review</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span>Live analysis</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 2: Post-Call Report */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                activeStage === 2 ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <div className="w-full max-w-lg p-6">
                <div className="bg-white rounded-xl shadow-lg p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4 text-foreground" />
                    <span className="text-sm font-semibold">Post-Call Report</span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="p-2 bg-secondary rounded-lg">
                      <p className="font-medium text-xs text-muted-foreground uppercase">Summary</p>
                      <p>ACME exploring enterprise solution. Security review required.</p>
                    </div>
                    <div className="p-2 bg-secondary rounded-lg">
                      <p className="font-medium text-xs text-muted-foreground uppercase">Risks</p>
                      <p>Security compliance timeline unclear</p>
                    </div>
                    <div className="p-2 bg-secondary rounded-lg">
                      <p className="font-medium text-xs text-muted-foreground uppercase">Next Steps</p>
                      <p>Schedule technical deep-dive with CTO</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 3: Tool Sync */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                activeStage === 3 ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <div className="w-full max-w-3xl p-6">
                <div className="flex items-center justify-center gap-8">
                  {/* CRM Card */}
                  <div className="bg-white rounded-xl shadow-lg p-4 w-40 animate-fade-up">
                    <p className="text-xs font-semibold text-orange-600 mb-2">CRM Update</p>
                    <p className="text-xs text-muted-foreground">Stage: Security Review</p>
                    <p className="text-xs text-muted-foreground">Next: Tech Review</p>
                  </div>
                  {/* Arrow */}
                  <div className="hidden md:block">
                    <ArrowRight className="w-6 h-6 text-muted-foreground animate-pulse" />
                  </div>
                  {/* Jira Card */}
                  <div className="bg-white rounded-xl shadow-lg p-4 w-40 animate-fade-up" style={{ animationDelay: "0.1s" }}>
                    <p className="text-xs font-semibold text-blue-600 mb-2">Jira Tasks</p>
                    <p className="text-xs text-muted-foreground">Epic: ACME Onboard</p>
                    <p className="text-xs text-muted-foreground">3 tasks created</p>
                  </div>
                  {/* Arrow */}
                  <div className="hidden md:block">
                    <ArrowRight className="w-6 h-6 text-muted-foreground animate-pulse" style={{ animationDelay: "0.1s" }} />
                  </div>
                  {/* Slack Card */}
                  <div className="bg-white rounded-xl shadow-lg p-4 w-40 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                    <p className="text-xs font-semibold text-purple-600 mb-2">Slack Update</p>
                    <p className="text-xs text-muted-foreground">#deals channel</p>
                    <p className="text-xs text-muted-foreground">Summary posted</p>
                  </div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-6">Outputs synced to your tools automatically</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
