"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, Building2, Users, Mail, Phone } from "lucide-react"

export function EnterpriseContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    teamSize: "",
    phone: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.email && formData.name && formData.company) {
      setSubmitted(true)
    }
  }

  return (
    <section id="contact" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Demo Talep Edin
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Satış ekibimiz sizinle iletişime geçerek Ashera&apos;nın organizasyonunuza nasıl değer katabileceğini gösterecek.
          </p>
        </div>

        {submitted ? (
          <div className="glass-card rounded-3xl p-12 text-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Teşekkür Ederiz!</h3>
            <p className="text-muted-foreground mb-2">
              Talebiniz alındı. Ekibimiz 24 saat içinde sizinle iletişime geçecek.
            </p>
            <p className="text-sm text-muted-foreground">
              Acil sorularınız için: <span className="font-medium">enterprise@ashera.ai</span>
            </p>
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Ad Soyad *</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Adınız Soyadınız"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="pl-12 h-14 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">İş E-postası *</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="isim@sirket.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="pl-12 h-14 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Şirket Adı *</label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Şirket Adı"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                      className="pl-12 h-14 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Telefon</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="+90 5XX XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="pl-12 h-14 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Satış Ekibi Büyüklüğü</label>
                <select
                  value={formData.teamSize}
                  onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                  className="w-full h-14 px-4 rounded-xl border border-input bg-background"
                >
                  <option value="">Seçiniz</option>
                  <option value="5-10">5-10 kişi</option>
                  <option value="10-25">10-25 kişi</option>
                  <option value="25-50">25-50 kişi</option>
                  <option value="50-100">50-100 kişi</option>
                  <option value="100+">100+ kişi</option>
                </select>
              </div>

              <Button
                type="submit"
                className="w-full bg-foreground text-background hover:bg-foreground/90 h-14 rounded-xl font-medium text-lg"
              >
                Demo Talep Et
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Formu göndererek Gizlilik Politikamızı kabul etmiş olursunuz.
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
