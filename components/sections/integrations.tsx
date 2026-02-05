"use client"

import { useEffect, useRef, useState } from "react"
import { Calendar, Video, MessageCircle, Database, FileSpreadsheet, CheckSquare, LayoutGrid, Columns } from "lucide-react"

const tools = [
  { name: "Google Calendar", icon: Calendar, color: "bg-blue-500" },
  { name: "Google Meet", icon: Video, color: "bg-green-500" },
  { name: "Zoom", icon: Video, color: "bg-blue-600" },
  { name: "Slack", icon: MessageCircle, color: "bg-purple-500" },
  { name: "HubSpot", icon: Database, color: "bg-orange-500" },
  { name: "Salesforce", icon: Database, color: "bg-blue-400" },
  { name: "Notion", icon: FileSpreadsheet, color: "bg-gray-800" },
  { name: "Airtable", icon: LayoutGrid, color: "bg-teal-500" },
  { name: "Asana", icon: CheckSquare, color: "bg-red-500" },
  { name: "Trello", icon: Columns, color: "bg-blue-500" },
  { name: "Jira", icon: CheckSquare, color: "bg-blue-600" },
]

export function Integrations() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeConnections, setActiveConnections] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      const animateConnections = () => {
        const randomIndices = Array.from({ length: 5 }, () =>
          Math.floor(Math.random() * tools.length)
        )
        setActiveConnections(randomIndices)
      }
      animateConnections()
      const interval = setInterval(animateConnections, 2000)
      return () => clearInterval(interval)
    }
  }, [isVisible])

  return (
    <section id="integrations" ref={sectionRef} className="py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Connect only what you use
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your tools. Ashera syncs the right outputs to each place — automatically.
          </p>
        </div>

        {/* Connection Map */}
        <div className="relative">
          {/* Center Hub */}
          <div className="flex justify-center mb-16">
            <div className="relative">
              {/* Ashera Hub */}
              <div className="w-32 h-32 rounded-full bg-foreground flex items-center justify-center text-background font-bold text-lg shadow-2xl z-10 relative">
                Ashera
              </div>
              {/* Animated ring */}
              <div className="absolute inset-0 rounded-full border-2 border-foreground/20 animate-ping" style={{ animationDuration: "2s" }} />
            </div>
          </div>

          {/* SVG Connection Lines */}
          <svg
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-48 pointer-events-none"
            viewBox="0 0 800 200"
            preserveAspectRatio="xMidYMid meet"
          >
            {tools.map((_, index) => {
              const angle = (index / tools.length) * Math.PI - Math.PI / 2
              const endX = 400 + Math.cos(angle + Math.PI / 2) * 300
              const endY = 180
              const isActive = activeConnections.includes(index)
              return (
                <line
                  key={`line-${index}-${_}`}
                  x1="400"
                  y1="64"
                  x2={endX}
                  y2={endY}
                  stroke={isActive ? "#000" : "#e5e5e5"}
                  strokeWidth={isActive ? 2 : 1}
                  strokeDasharray={isActive ? "none" : "4 4"}
                  className="transition-all duration-500"
                />
              )
            })}
          </svg>

          {/* Tools Grid */}
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-8">
            {tools.map((tool, index) => {
              const isActive = activeConnections.includes(index)
              return (
                <div
                  key={tool.name}
                  className={`flex flex-col items-center transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-all duration-500 ${
                      isActive
                        ? `${tool.color} text-white shadow-lg scale-110`
                        : "bg-white text-muted-foreground shadow-md"
                    }`}
                  >
                    <tool.icon className="w-7 h-7" />
                  </div>
                  <span className={`text-sm font-medium transition-colors duration-500 ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {tool.name}
                  </span>
                  {isActive && (
                    <span className="text-xs text-green-600 mt-1 animate-fade-in">Connected</span>
                  )}
                </div>
              )
            })}
          </div>

          {/* Labels */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {["Connect Calendar", "Connect CRM", "Connect Jira", "Connect Slack"].map((label) => (
              <span
                key={label}
                className="px-4 py-2 bg-white rounded-full text-sm font-medium shadow-sm border border-border"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
