"use client"

import { Play } from "lucide-react"

const videos = [
  {
    title: "Live call copilot demo",
    description: "See how Ashera provides real-time intelligence during meetings",
    status: "Coming soon",
  },
  {
    title: "Post-call outputs & tool sync",
    description: "Watch how reports automatically flow to your CRM, Jira, and Slack",
    status: "Coming soon",
  },
]

export function VideoPlaceholders() {
  return (
    <section className="py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            See Ashera in action
          </h2>
          <p className="text-lg text-muted-foreground">
            Watch how Ashera transforms your GTM workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video) => (
            <div
              key={video.title}
              className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Shimmer Background */}
              <div className="absolute inset-0 animate-shimmer" />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                  <Play className="w-8 h-8 text-foreground fill-foreground ml-1" />
                </div>
              </div>

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white mb-3">
                  {video.status}
                </span>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {video.title}
                </h3>
                <p className="text-sm text-white/80">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
