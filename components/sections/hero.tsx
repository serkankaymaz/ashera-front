"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Calendar, Mail, FileText, CheckCircle } from "lucide-react"
import Link from "next/link"

const workflows = [
  { 
    query: "Yarınki toplantılarımı özetle", 
    result: "3 toplantınız var: 09:00 Proje güncelleme, 14:00 Müşteri görüşmesi, 16:30 Haftalık sync",
    icon: Calendar
  },
  { 
    query: "Son e-postalarımı kategorize et", 
    result: "5 acil, 12 bilgilendirme, 3 takip gerekli olarak sınıflandırıldı",
    icon: Mail
  },
  { 
    query: "Bu hafta yaptıklarımı raporla", 
    result: "Haftalık rapor oluşturuldu: 8 görev tamamlandı, 3 devam ediyor",
    icon: FileText
  },
]

export function Hero() {
  const [activeWorkflow, setActiveWorkflow] = useState(0)
  const [typing, setTyping] = useState(true)
  const [displayedText, setDisplayedText] = useState("")

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWorkflow((prev) => (prev + 1) % workflows.length)
      setTyping(true)
      setDisplayedText("")
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (typing) {
      const text = workflows[activeWorkflow].query
      let index = 0
      const typeInterval = setInterval(() => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index))
          index++
        } else {
          setTyping(false)
          clearInterval(typeInterval)
        }
      }, 50)
      return () => clearInterval(typeInterval)
    }
  }, [activeWorkflow, typing])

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
          <Sparkles className="w-4 h-4" />
          <span>Kişisel AI asistanınız</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-8 text-balance animate-fade-up">
          Günlük işleriniz,
          <br />
          <span className="text-muted-foreground">AI ile otomatik.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Araçlarınızı bağlayın. Basit bir dille sorular sorun. 
          İşlerinizi otomatik olarak halledin.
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

      {/* Interactive Demo */}
      <div className="mt-20 w-full max-w-4xl mx-auto relative z-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <div className="glass-card rounded-3xl p-8 md:p-12">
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
                  {(() => {
                    const IconComponent = workflows[activeWorkflow].icon
                    return <IconComponent className="w-6 h-6 text-foreground flex-shrink-0" />
                  })()}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Ashera yanıtı:</p>
                    <p className="text-foreground font-medium">{workflows[activeWorkflow].result}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-xs text-green-600">Otomatik tamamlandı</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Workflow Pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {workflows.map((workflow, index) => (
                <button
                  key={workflow.query}
                  onClick={() => {
                    setActiveWorkflow(index)
                    setTyping(true)
                    setDisplayedText("")
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeWorkflow === index
                      ? "bg-foreground text-background"
                      : "bg-white text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {(() => {
                    const IconComponent = workflow.icon
                    return <IconComponent className="w-4 h-4 inline mr-2" />
                  })()}
                  {workflow.query.split(" ").slice(0, 2).join(" ")}...
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
