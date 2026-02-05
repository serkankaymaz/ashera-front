"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Video, FileText, Database, CheckCircle, Play } from "lucide-react"
import Link from "next/link"

const workflowSteps = [
  { 
    id: "meeting",
    title: "Toplantı",
    description: "Google Meet / Zoom",
    icon: Video,
    active: true
  },
  { 
    id: "notes",
    title: "Notlar & Analiz",
    description: "Otomatik transkript",
    icon: FileText,
    active: false
  },
  { 
    id: "sync",
    title: "Sistemlere Aktar",
    description: "CRM, Jira, Notion...",
    icon: Database,
    active: false
  },
]

const demoQueries = [
  { 
    query: "Son toplantıdaki action item'ları Jira'ya aktar", 
    result: "3 task oluşturuldu: Backend API, Frontend entegrasyonu, Test senaryoları",
  },
  { 
    query: "Bu ayki tüm müşteri görüşmelerini özetle", 
    result: "12 görüşme analiz edildi: 8 olumlu, 3 takip gerekli, 1 risk",
  },
  { 
    query: "Geçen haftaki toplantılardan CRM'e müşteri notlarını ekle", 
    result: "5 müşteri kaydı güncellendi: Salesforce'a senkronize edildi",
  },
]

export function Hero() {
  const [activeStep, setActiveStep] = useState(0)
  const [activeQuery, setActiveQuery] = useState(0)
  const [typing, setTyping] = useState(true)
  const [displayedText, setDisplayedText] = useState("")

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length)
    }, 2000)
    return () => clearInterval(stepInterval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuery((prev) => (prev + 1) % demoQueries.length)
      setTyping(true)
      setDisplayedText("")
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (typing) {
      const text = demoQueries[activeQuery].query
      let index = 0
      const typeInterval = setInterval(() => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index))
          index++
        } else {
          setTyping(false)
          clearInterval(typeInterval)
        }
      }, 40)
      return () => clearInterval(typeInterval)
    }
  }, [activeQuery, typing])

  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white pointer-events-none" />
      
      {/* Content */}
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium text-muted-foreground mb-8 animate-fade-up">
          <Video className="w-4 h-4" />
          <span>Toplantı bazlı iş akışı otomasyonu</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-8 text-balance animate-fade-up">
          İş Akışlarınız,
          <br />
          <span className="text-muted-foreground">AI ile Otomatik.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Ashera toplantılarınıza katılır, notlar çıkarır, raporlar oluşturur ve 
          tüm çıktıları CRM, Jira ve diğer araçlarınıza otomatik olarak aktarır.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <Button
            className="bg-foreground text-background hover:bg-foreground/90 px-8 py-6 rounded-full text-lg font-medium"
          >
            Hemen Dene - Ücretsiz
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-foreground/20 hover:bg-foreground/5 px-8 py-6 rounded-full text-lg font-medium bg-transparent"
          >
            <Link href="/enterprise">
              Kurumsal Çözümler
            </Link>
          </Button>
        </div>
      </div>

      {/* Workflow Flow Animation */}
      <div className="mt-16 w-full max-w-4xl mx-auto relative z-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
          {workflowSteps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div 
                className={`flex flex-col items-center transition-all duration-500 ${
                  activeStep === index ? "scale-110" : "scale-100 opacity-60"
                }`}
              >
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-2 transition-all duration-500 ${
                  activeStep === index 
                    ? "bg-foreground text-background shadow-xl" 
                    : "bg-secondary text-muted-foreground"
                }`}>
                  <step.icon className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <span className="text-sm font-medium">{step.title}</span>
                <span className="text-xs text-muted-foreground">{step.description}</span>
              </div>
              {index < workflowSteps.length - 1 && (
                <div className={`hidden md:block w-16 h-0.5 mx-4 transition-all duration-500 ${
                  activeStep > index ? "bg-foreground" : "bg-border"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Demo */}
      <div className="w-full max-w-4xl mx-auto relative z-10 animate-fade-up" style={{ animationDelay: "0.4s" }}>
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center">
              <Play className="w-5 h-5 text-background" />
            </div>
            <div>
              <p className="font-medium">Ashera ile Sorgulayın</p>
              <p className="text-sm text-muted-foreground">Toplantı verileriniz her zaman elinizin altında</p>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="bg-secondary/50 rounded-2xl p-6">
            {/* Input */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">
                    {displayedText}
                    {typing && <span className="animate-pulse">|</span>}
                  </span>
                </div>
              </div>
            </div>

            {/* Result */}
            <div className={`transition-all duration-500 ${!typing ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-foreground">
                <div className="flex items-start gap-4">
                  <Database className="w-6 h-6 text-foreground flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Ashera:</p>
                    <p className="text-foreground font-medium">{demoQueries[activeQuery].result}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs text-green-600">Sistemlere aktarıldı</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Query Pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {demoQueries.map((query, index) => (
                <button
                  key={query.query}
                  onClick={() => {
                    setActiveQuery(index)
                    setTyping(true)
                    setDisplayedText("")
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeQuery === index
                      ? "bg-foreground text-background"
                      : "bg-white text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {query.query.split(" ").slice(0, 3).join(" ")}...
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
