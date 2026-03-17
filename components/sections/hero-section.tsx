"use client"

import { Download, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TypingAnimation } from "@/components/typing-animation"
import Image from "next/image"

interface HeroSectionProps {
  profile: {
    name: string
    roles: string[]
    profileImage: string
    resumeUrl: string
    socialLinks: {
      linkedin: string
      github: string
      twitter: string
    }
  }
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-primary/30 relative z-400">
              <Image
                src={profile.profileImage}
                alt={profile.name}
                fill
                className="object-cover object-top"
                priority
              />
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 w-48 h-48 md:w-64 md:h-64 rounded-full bg-primary/20 blur-2xl" />
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <p className="text-primary text-sm md:text-base mb-2 tracking-wider uppercase">
              Welcome to my portfolio
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-balance">
              {profile.name}
            </h1>
            <div className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 h-10">
              <TypingAnimation texts={profile.roles} />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
              <Button asChild size="lg" className="gap-2">
                <a href={profile.resumeUrl} download>
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:bg-primary/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:bg-primary/20 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:bg-primary/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
