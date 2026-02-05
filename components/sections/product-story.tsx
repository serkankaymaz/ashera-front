"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle, MessageSquare, Zap, FileText, ArrowRight, AlertTriangle, Users, TrendingUp } from "lucide-react"

const beforeItems = [
  "Review meeting agenda",
  "Identify key stakeholders",
  "Surface deal risks",
  "Prepare key questions",
  "Decision process hints",
]

const duringBriefs = [
  { icon: AlertTriangle, color: "text-amber-500", label: "Objection detected:", value: "Security review" },
  { icon: Users, color: "text-blue-500", label: "Decision maker mentioned:", value: "Head of RevOps" },
  { icon: TrendingUp, color: "text-green-500", label: "Suggested next step:", value: "Book technical review" },
]

const afterSections = [
  { title: "Summary", content: "ACME exploring enterprise solution. Security review required before procurement." },
  { title: "Risks & Blockers", content: "Security compliance timeline unclear. Budget approval pending Q2." },
  { title: "Next Steps", content: "Schedule technical deep-dive with CTO. Send compliance docs." },
  { title: "Stakeholders", content: "John (Champion), Sarah (Economic Buyer), Mike (Technical)" },
  { title: "Signals", content: "+ Strong interest in automation. - Concerned about implementation time." },
]

export function ProductStory() {
  const [beforeVisible, setBeforeVisible] = useState(false)
  const [duringVisible, setDuringVisible] = useState(false)
  const [afterVisible, setAfterVisible] = useState(false)
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const [visibleBriefs, setVisibleBriefs] = useState<number[]>([])
  const [showOutputs, setShowOutputs] = useState(false)

  const beforeRef = useRef<HTMLDivElement>(null)
  const duringRef = useRef<HTMLDivElement>(null)
  const afterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === beforeRef.current) setBeforeVisible(true)
            if (entry.target === duringRef.current) setDuringVisible(true)
            if (entry.target === afterRef.current) setAfterVisible(true)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (beforeRef.current) observer.observe(beforeRef.current)
    if (duringRef.current) observer.observe(duringRef.current)
    if (afterRef.current) observer.observe(afterRef.current)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (beforeVisible) {
      beforeItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems((prev) => [...prev, index])
        }, index * 400)
      })
    }
  }, [beforeVisible])

  useEffect(() => {
    if (duringVisible) {
      duringBriefs.forEach((_, index) => {
        setTimeout(() => {
          setVisibleBriefs((prev) => [...prev, index])
        }, index * 600)
      })
    }
  }, [duringVisible])

  useEffect(() => {
    if (afterVisible) {
      setTimeout(() => setShowOutputs(true), 1500)
    }
  }, [afterVisible])

  return (
    <section id="product" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Before. During. After.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ashera works across the entire meeting lifecycle — preparing your reps, supporting them live, and automating everything after.
          </p>
        </div>

        {/* Before the Call */}
        <div ref={beforeRef} className="mb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 block">Before the call</span>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Prep plan, ready to go</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Before every meeting, Ashera generates a prep plan — agenda highlights, stakeholder context, deal risks, and questions to ask.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-foreground" />
                <span className="text-sm font-medium">Prep Plan — ACME Discovery Call</span>
              </div>
              <div className="space-y-3">
                {beforeItems.map((item, index) => (
                  <div
                    key={item}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      visibleItems.includes(index)
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-4"
                    }`}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* During the Call */}
        <div ref={duringRef} className="mb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="glass-card rounded-2xl p-8">
                <div className="flex gap-4">
                  {/* Meeting View */}
                  <div className="flex-1 bg-secondary rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">JD</div>
                      <div>
                        <p className="font-medium text-sm">John from ACME</p>
                        <p className="text-xs text-muted-foreground">Speaking...</p>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-4">
                      <div className="w-1 h-4 bg-green-500 rounded-full animate-pulse" />
                      <div className="w-1 h-6 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
                      <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                      <div className="w-1 h-5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.3s" }} />
                    </div>
                    <p className="text-xs text-muted-foreground italic">{'"We need to get security sign-off before we can move forward..."'}</p>
                  </div>
                  {/* Copilot Panel */}
                  <div className="w-64 bg-white rounded-xl p-4 border-l-4 border-foreground shadow-lg">
                    <div className="flex items-center gap-2 mb-4">
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">Copilot</span>
                    </div>
                    <div className="space-y-3">
                      {duringBriefs.map((brief, index) => (
                        <div
                          key={brief.label}
                          className={`transition-all duration-500 ${
                            visibleBriefs.includes(index)
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 translate-x-4"
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <brief.icon className={`w-4 h-4 ${brief.color} mt-0.5 flex-shrink-0`} />
                            <div>
                              <p className="text-xs font-medium">{brief.label}</p>
                              <p className="text-xs text-muted-foreground">{brief.value}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {visibleBriefs.length > 0 && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span>Typing...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 block">During the call</span>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Real-time intelligence</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As the conversation flows, Ashera surfaces objections, identifies decision makers, and suggests next steps — all in real time.
              </p>
            </div>
          </div>
        </div>

        {/* After the Call */}
        <div ref={afterRef}>
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 block">After the call</span>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Structured outputs, synced everywhere</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Post-call reports break down into structured outputs that flow directly to your CRM, Jira, and Slack.
            </p>
          </div>

          <div className="relative">
            {/* Report Card */}
            <div className={`glass-card rounded-2xl p-8 max-w-2xl mx-auto transition-all duration-700 ${showOutputs ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}>
              <div className="flex items-center gap-2 mb-6">
                <FileText className="w-5 h-5" />
                <span className="text-sm font-semibold">Post-Call Report — ACME Discovery</span>
              </div>
              <div className="grid gap-4">
                {afterSections.map((section) => (
                  <div key={section.title} className="p-3 bg-secondary rounded-lg">
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">{section.title}</p>
                    <p className="text-sm">{section.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Output Cards */}
            {showOutputs && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="bg-white rounded-xl shadow-xl p-6 w-56 animate-fade-up border-t-4 border-orange-500">
                    <p className="text-sm font-semibold text-orange-600 mb-3">CRM Update</p>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between"><span className="text-muted-foreground">Stage:</span><span>Security Review</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Next Step:</span><span>Tech Review</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Champion:</span><span>John</span></div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-xl p-6 w-56 animate-fade-up border-t-4 border-blue-500" style={{ animationDelay: "0.15s" }}>
                    <p className="text-sm font-semibold text-blue-600 mb-3">Jira Pack</p>
                    <div className="space-y-2 text-xs">
                      <div><span className="text-muted-foreground">Epic:</span> ACME Onboarding</div>
                      <div><span className="text-muted-foreground">Task 1:</span> Send compliance docs</div>
                      <div><span className="text-muted-foreground">Task 2:</span> Schedule CTO call</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-xl p-6 w-56 animate-fade-up border-t-4 border-purple-500" style={{ animationDelay: "0.3s" }}>
                    <p className="text-sm font-semibold text-purple-600 mb-3">Slack Knowledge</p>
                    <div className="space-y-2 text-xs">
                      <div><span className="text-muted-foreground">Channel:</span> #deals</div>
                      <div><span className="text-muted-foreground">Summary:</span> Posted</div>
                      <div><span className="text-muted-foreground">Queryable:</span> Yes</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
