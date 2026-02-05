"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const plans = [
  {
    name: "Ücretsiz",
    price: "0",
    period: "/ay",
    description: "Ashera'yı keşfetmek için ideal başlangıç",
    features: [
      "Günde 10 sorgu",
      "2 uygulama entegrasyonu",
      "Temel iş akışları",
      "7 günlük geçmiş",
    ],
    cta: "Hemen Başla",
    highlight: false,
  },
  {
    name: "Pro",
    price: "49",
    period: "/ay",
    description: "Bireysel kullanıcılar için tam deneyim",
    features: [
      "Sınırsız sorgu",
      "Tüm uygulama entegrasyonları",
      "Gelişmiş iş akışları",
      "Sınırsız geçmiş",
      "Öncelikli destek",
      "Özel otomasyonlar",
    ],
    cta: "7 Gün Ücretsiz Dene",
    highlight: true,
  },
  {
    name: "Kurumsal",
    price: "İletişim",
    period: "",
    description: "Ekipler ve şirketler için özel çözümler",
    features: [
      "Pro'daki her şey",
      "Takım yönetimi",
      "SSO entegrasyonu",
      "Özel API erişimi",
      "SLA garantisi",
      "Özel eğitim",
    ],
    cta: "Satışla Görüş",
    highlight: false,
    isEnterprise: true,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Basit Fiyatlandırma
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            Ücretsiz başlayın, ihtiyacınız oldukça yükseltin.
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
                  {plan.price !== "İletişim" && (
                    <span className={plan.highlight ? "text-background/70" : "text-muted-foreground"}>₺</span>
                  )}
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

              {plan.isEnterprise ? (
                <Button
                  asChild
                  className={`w-full py-6 rounded-full font-medium ${
                    plan.highlight
                      ? "bg-background text-foreground hover:bg-background/90"
                      : "bg-foreground text-background hover:bg-foreground/90"
                  }`}
                >
                  <Link href="/enterprise">
                    {plan.cta}
                  </Link>
                </Button>
              ) : (
                <Button
                  className={`w-full py-6 rounded-full font-medium ${
                    plan.highlight
                      ? "bg-background text-foreground hover:bg-background/90"
                      : "bg-foreground text-background hover:bg-foreground/90"
                  }`}
                >
                  {plan.cta}
                </Button>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          Tüm ücretli planlarda 7 gün ücretsiz deneme. Kredi kartı gerekmez.
        </p>
      </div>
    </section>
  )
}
