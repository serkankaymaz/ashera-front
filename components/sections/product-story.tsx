"use client"

import { useEffect, useRef, useState } from "react"
import { 
  Plug, MessageSquare, Zap, 
  Calendar, Mail, FileText, CheckSquare, 
  Clock, Sparkles, ArrowRight
} from "lucide-react"

const steps = [
  {
    id: "connect",
    title: "Araçlarınızı Bağlayın",
    description: "Kullandığınız tüm araçları tek bir yerde birleştirin. Takvim, e-posta, görev yönetimi ve daha fazlası.",
    icon: Plug,
  },
  {
    id: "ask",
    title: "Basit Dille Sorun",
    description: "Karmaşık komutlara gerek yok. Günlük konuşma dilinizle ne istediğinizi söyleyin.",
    icon: MessageSquare,
  },
  {
    id: "automate",
    title: "Otomatik Olarak Halledin",
    description: "Ashera işlerinizi anlar ve otomatik olarak gerçekleştirir. Siz sadece onaylayın.",
    icon: Zap,
  },
]

const useCases = [
  {
    query: "Bu hafta ne kadar toplantım var?",
    response: "Bu hafta 12 toplantınız var. En yoğun gün Çarşamba (4 toplantı).",
    icon: Calendar,
    color: "bg-blue-500",
  },
  {
    query: "Okunmamış önemli e-postaları özetle",
    response: "3 acil e-posta var: Proje teslimi, Müşteri talebi, Bütçe onayı.",
    icon: Mail,
    color: "bg-green-500",
  },
  {
    query: "Yarınki sunumum için notları hazırla",
    response: "Sunum notları oluşturuldu: 5 ana başlık, 12 madde, tahmini 15 dk.",
    icon: FileText,
    color: "bg-purple-500",
  },
  {
    query: "Tamamlanmamış görevlerimi listele",
    response: "7 açık görev: 2 bugün, 3 bu hafta, 2 gelecek hafta.",
    icon: CheckSquare,
    color: "bg-orange-500",
  },
]

export function ProductStory() {
  const [activeStep, setActiveStep] = useState(0)
  const [visibleCases, setVisibleCases] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Animate use cases
          useCases.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCases((prev) => [...prev, index])
            }, index * 200)
          })
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="product" className="py-32 px-6" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Nasıl Çalışır?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Üç basit adımda tüm günlük işlerinizi otomatikleştirin.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {steps.map((step, index) => (
            <div 
              key={step.id}
              className={`relative p-8 rounded-2xl transition-all duration-500 ${
                activeStep === index 
                  ? "glass-card scale-105" 
                  : "bg-secondary/30"
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${
                activeStep === index 
                  ? "bg-foreground text-background" 
                  : "bg-secondary text-muted-foreground"
              }`}>
                <step.icon className="w-7 h-7" />
              </div>
              <div className="absolute top-8 right-8 text-6xl font-bold text-secondary">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              
              {index < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground/30" />
              )}
            </div>
          ))}
        </div>

        {/* Use Cases */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Her Şeyi Sorabilirsiniz</h3>
            <p className="text-muted-foreground">Günlük iş akışlarınız için örnek sorgular</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => (
              <div
                key={useCase.query}
                className={`glass-card rounded-2xl p-6 transition-all duration-500 ${
                  visibleCases.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                {/* Query */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-10 h-10 rounded-lg ${useCase.color} flex items-center justify-center text-white flex-shrink-0`}>
                    <useCase.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Siz:</p>
                    <p className="font-medium">{useCase.query}</p>
                  </div>
                </div>

                {/* Response */}
                <div className="bg-secondary/50 rounded-xl p-4 ml-14">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-foreground" />
                    <span className="text-sm text-muted-foreground">Ashera:</span>
                  </div>
                  <p className="text-sm">{useCase.response}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Saved */}
        <div className="glass-card rounded-3xl p-8 md:p-12 text-center">
          <Clock className="w-12 h-12 mx-auto mb-6 text-foreground" />
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Haftada Ortalama <span className="text-green-500">5 Saat</span> Kazanın
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Kullanıcılarımız rutin işleri Ashera&apos;ya bırakarak haftada ortalama 5 saat tasarruf ediyor. 
            Bu zamanı gerçekten önemli işlere ayırın.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-foreground">2.5x</p>
              <p className="text-sm text-muted-foreground">Daha hızlı e-posta yönetimi</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-foreground">89%</p>
              <p className="text-sm text-muted-foreground">Görev tamamlama oranı</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-foreground">15dk</p>
              <p className="text-sm text-muted-foreground">Günlük ortalama kullanım</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
