import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { ProductStory } from "@/components/sections/product-story"
import { Integrations } from "@/components/sections/integrations"
import { SlackQuery } from "@/components/sections/slack-query"
import { VideoPlaceholders } from "@/components/sections/video-placeholders"
import { Pricing } from "@/components/sections/pricing"
import { FAQ } from "@/components/sections/faq"
import { Enterprise } from "@/components/sections/enterprise"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductStory />
      <Integrations />
      <SlackQuery />
      <VideoPlaceholders />
      <Pricing />
      <FAQ />
      <Enterprise />
      <Footer />
    </main>
  )
}
