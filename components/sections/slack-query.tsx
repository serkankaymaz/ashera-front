"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle, Send, Hash } from "lucide-react"

const query = "What are the top risks for the ACME deal?"

const response = {
  intro: "Here are the top risks for ACME deal:",
  items: [
    { source: "From last call (Jan 15)", text: "Security compliance timeline unclear — need sign-off before Q2" },
    { source: "From CRM", text: "Budget approval pending, champion hasn't confirmed internal buy-in" },
    { source: "From report", text: "Technical evaluation delayed due to CTO availability" },
    { source: "From Slack thread", text: "Implementation timeline concerns raised by Solutions team" },
  ]
}

export function SlackQuery() {
  const [isVisible, setIsVisible] = useState(false)
  const [showQuery, setShowQuery] = useState(false)
  const [typedQuery, setTypedQuery] = useState("")
  const [showResponse, setShowResponse] = useState(false)
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.4 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      setTimeout(() => setShowQuery(true), 500)
    }
  }, [isVisible])

  useEffect(() => {
    if (showQuery) {
      let i = 0
      const interval = setInterval(() => {
        if (i <= query.length) {
          setTypedQuery(query.slice(0, i))
          i++
        } else {
          clearInterval(interval)
          setTimeout(() => setShowResponse(true), 800)
        }
      }, 50)
      return () => clearInterval(interval)
    }
  }, [showQuery])

  useEffect(() => {
    if (showResponse) {
      response.items.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems((prev) => [...prev, index])
        }, index * 400)
      })
    }
  }, [showResponse])

  return (
    <section id="how-it-works" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Ask your GTM memory
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ashera unifies knowledge across all your integrated tools. Query it naturally from Slack.
          </p>
        </div>

        {/* Slack UI Mock */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Slack Header */}
            <div className="bg-[#4A154B] text-white px-6 py-4 flex items-center gap-3">
              <Hash className="w-5 h-5" />
              <span className="font-semibold">deals</span>
            </div>

            {/* Chat Area */}
            <div className="p-6 min-h-[400px] bg-white">
              {/* User Message */}
              {showQuery && (
                <div className="flex items-start gap-4 mb-6 animate-fade-up">
                  <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white font-medium text-sm flex-shrink-0">
                    YU
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">You</span>
                      <span className="text-xs text-muted-foreground">12:34 PM</span>
                    </div>
                    <div className="bg-secondary rounded-lg px-4 py-3">
                      <p className="text-sm">
                        <span className="text-blue-600 font-medium">@Ashera</span>{" "}
                        {typedQuery}
                        {typedQuery.length < query.length && (
                          <span className="inline-block w-0.5 h-4 bg-foreground ml-0.5 animate-pulse" />
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Ashera Response */}
              {showResponse && (
                <div className="flex items-start gap-4 animate-fade-up">
                  <div className="w-10 h-10 rounded-lg bg-foreground flex items-center justify-center text-background font-bold text-sm flex-shrink-0">
                    A
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">Ashera</span>
                      <span className="px-1.5 py-0.5 bg-foreground/10 rounded text-xs font-medium">APP</span>
                      <span className="text-xs text-muted-foreground">12:34 PM</span>
                    </div>
                    <div className="bg-secondary/50 rounded-lg px-4 py-4 border border-border">
                      <p className="text-sm font-medium mb-4">{response.intro}</p>
                      <div className="space-y-3">
                        {response.items.map((item, index) => (
                          <div
                            key={item.source}
                            className={`flex items-start gap-3 transition-all duration-500 ${
                              visibleItems.includes(index)
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-4"
                            }`}
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                            <div>
                              <span className="text-xs text-muted-foreground block mb-0.5">{item.source}</span>
                              <span className="text-sm">{item.text}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      {visibleItems.length === response.items.length && (
                        <div className="mt-4 pt-4 border-t border-border/50">
                          <p className="text-xs text-muted-foreground">
                            Data synthesized from 3 calls, 2 CRM records, and 5 Slack threads
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="px-6 py-4 border-t border-border bg-secondary/30">
              <div className="flex items-center gap-3 bg-white rounded-lg border border-border px-4 py-3">
                <MessageCircle className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground flex-1">Message #deals</span>
                <Send className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-muted-foreground mt-8 text-sm">
          Ashera is the unified system that connects knowledge across all your integrated tools.
        </p>
      </div>
    </section>
  )
}
