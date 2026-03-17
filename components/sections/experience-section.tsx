"use client"

import { useInView } from "@/hooks/use-in-view"
import { Briefcase, GraduationCap } from "lucide-react"

interface TimelineItem {
  id: string
  type: "education" | "work"
  title: string
  organization: string
  location: string
  startDate: string
  endDate: string
  description: string[]
}

interface ExperienceSectionProps {
  timeline: TimelineItem[]
}

export function ExperienceSection({ timeline }: ExperienceSectionProps) {
  const { ref, isInView } = useInView()

  return (
    <section id="experience" className="py-20 lg:py-32">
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
              My Journey
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Experience & Education
            </h2>
          </div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto">
            <div className="relative pl-8">
              {/* Timeline Line */}
              <div className="timeline-line" />

              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative pb-12 last:pb-0 transition-all duration-500 ${
                    isInView
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-background" />
                  </div>

                  {/* Content Card */}
                  <div className="glass rounded-xl p-6 ml-4">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                        {item.type === "education" ? (
                          <GraduationCap className="h-5 w-5" />
                        ) : (
                          <Briefcase className="h-5 w-5" />
                        )}
                      </div>

                      <div className="flex-1">
                        {/* Date */}
                        <div className="text-sm text-primary mb-1">
                          {item.startDate} - {item.endDate}
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold">{item.title}</h3>

                        {/* Organization */}
                        <p className="text-muted-foreground mb-3">
                          {item.organization}
                          {item.location && ` • ${item.location}`}
                        </p>

                        {/* Description */}
                        <ul className="space-y-2">
                          {item.description.map((desc, i) => (
                            <li
                              key={i}
                              className="text-sm text-muted-foreground flex gap-2"
                            >
                              <span className="text-primary">•</span>
                              {desc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
