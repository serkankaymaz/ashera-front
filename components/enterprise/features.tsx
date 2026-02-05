"use client"

import { 
  Users, BarChart3, Headphones, Settings, 
  Zap, Shield, Clock, Globe,
  CheckCircle
} from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Takım Yönetimi",
    description: "Sınırsız kullanıcı, rol bazlı erişim kontrolü ve takım analitiği.",
  },
  {
    icon: BarChart3,
    title: "Gelişmiş Analitik",
    description: "Pipeline görünürlüğü, deal risk skorları ve team performance metrikleri.",
  },
  {
    icon: Shield,
    title: "SSO & SCIM",
    description: "Kurumsal kimlik yönetimi ve otomatik kullanıcı provisioning.",
  },
  {
    icon: Settings,
    title: "Özel Workflow",
    description: "Şirketinize özel iş akışları ve otomasyon kuralları.",
  },
  {
    icon: Zap,
    title: "API Erişimi",
    description: "Tam kapsamlı REST API ile özel entegrasyonlar geliştirin.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Özel müşteri başarı yöneticisi ve öncelikli destek.",
  },
  {
    icon: Clock,
    title: "SLA Garantisi",
    description: "99.9% uptime garantisi ve hızlı response time.",
  },
  {
    icon: Globe,
    title: "Çoklu Dil",
    description: "Türkçe, İngilizce ve 10+ dilde tam destek.",
  },
]

const enterprisePlans = [
  {
    name: "Team",
    description: "Küçük satış ekipleri için",
    price: "Kullanıcı başına ₺199/ay",
    features: [
      "5-25 kullanıcı",
      "Tüm core özellikler",
      "Standard entegrasyonlar",
      "Email support",
      "Haftalık analitik raporları",
    ],
    highlight: false,
  },
  {
    name: "Business",
    description: "Büyüyen organizasyonlar için",
    price: "Kullanıcı başına ₺349/ay",
    features: [
      "25-100 kullanıcı",
      "Tüm Team özellikleri",
      "Gelişmiş analitik",
      "Öncelikli support",
      "Özel onboarding",
      "API erişimi",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    description: "Büyük kurumlar için",
    price: "Özel Fiyatlandırma",
    features: [
      "Sınırsız kullanıcı",
      "Tüm Business özellikleri",
      "SSO & SCIM",
      "Dedicated CSM",
      "SLA garantisi",
      "Özel entegrasyonlar",
      "On-premise seçeneği",
    ],
    highlight: false,
  },
]

export function EnterpriseFeatures() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Kurumsal Özellikler
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Büyük ekipler için tasarlanmış, ölçeklenebilir ve güvenli çözümler.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {features.map((feature) => (
            <div key={feature.title} className="glass-card rounded-2xl p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Pricing Plans */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Kurumsal Planlar</h3>
          <p className="text-muted-foreground">Ekip büyüklüğünüze göre esnek fiyatlandırma</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {enterprisePlans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? "bg-foreground text-background shadow-2xl ring-4 ring-foreground/20 scale-105"
                  : "glass-card"
              }`}
            >
              <div className="mb-6">
                <h3 className={`text-xl font-semibold mb-2 ${plan.highlight ? "text-background" : "text-foreground"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.highlight ? "text-background/70" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
                <p className={`text-lg font-bold ${plan.highlight ? "text-background" : "text-foreground"}`}>
                  {plan.price}
                </p>
              </div>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? "text-background" : "text-green-500"}`} />
                    <span className={`text-sm ${plan.highlight ? "text-background/90" : "text-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
