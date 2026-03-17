"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"

interface AboutSectionProps {
  about: {
    title: string
    description: string[]
    image: string
    highlights: { label: string; value: string }[]
  }
}

export function AboutSection({ about }: AboutSectionProps) {
  const { ref, isInView } = useInView()

  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary text-sm tracking-wider uppercase mb-2">
              Get to know me
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              About Me
            </h2>
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden glass">
                <Image
                  src={about.image}
                  alt="About me"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -z-10 top-8 -left-8 w-full h-full rounded-2xl border-2 border-primary/20" />
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2">
              <h3 className="text-2xl md:text-3xl font-semibold mb-6 gradient-text">
                {about.title}
              </h3>
              {about.description.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-muted-foreground leading-relaxed mb-4"
                >
                  {paragraph}
                </p>
              ))}

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {about.highlights.map((highlight, index) => (
                  <div key={index} className="glass rounded-lg p-4 text-center">
                    <div className="text-2xl md:text-3xl font-bold gradient-text">
                      {highlight.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {highlight.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
