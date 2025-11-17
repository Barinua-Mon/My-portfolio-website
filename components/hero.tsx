"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Twitter } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="pt-24 sm:pt-32 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-40 sm:w-64 h-40 sm:h-64 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-primary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto max-w-6xl w-full">
        <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="mb-4 sm:mb-6">
              <span className="inline-block text-xs sm:text-sm font-medium text-accent mb-3 sm:mb-4 animate-fade-in-up">
                Full Stack Developer | MERN • Next.js • Tailwind
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance animate-fade-in-up leading-tight"
              style={{ animationDelay: "0.2s" }}
            >
              Hey, I'm <span className="text-accent">Marshal</span>
            </h1>

            <p
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mb-8 sm:mb-12 text-balance animate-fade-in-up leading-relaxed"
              style={{ animationDelay: "0.4s" }}
            >
              Based in Nigeria, crafting beautiful and functional web applications with MERN Stack, Next.js, and
              Tailwind CSS.
            </p>

            <div
              className="flex flex-col xs:flex-row gap-3 mb-8 sm:mb-12 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="w-full xs:w-auto text-sm sm:text-base"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="w-full xs:w-auto text-sm sm:text-base"
              >
                Get In Touch
              </Button>
            </div>

            <div
              className="flex items-center gap-4 sm:gap-6 animate-fade-in-up flex-wrap"
              style={{ animationDelay: "0.8s" }}
            >
              <a
                href="https://github.com/Barinua-Mon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent/10 rounded-lg"
                aria-label="GitHub"
              >
                <Github className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/barinua-mon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent/10 rounded-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
              <a
                href="https://x.com/Baron96795712"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent/10 rounded-lg"
                aria-label="Twitter"
              >
                <Twitter className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
              <a
                href="mailto:mbmarshal@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent/10 rounded-lg"
                aria-label="Email"
              >
                <Mail className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
            </div>
          </div>

          {/* Right Image - Profile Picture */}
          <div
            className={`transition-all duration-1000 w-full max-w-sm mx-auto md:max-w-none ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
            style={{ transitionDelay: "0.3s" }}
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-4 border-accent/20 hover:border-accent/40 transition-colors">
              <Image
                src="/IMG_20250226_093341_599.jpg"
                alt="Marshal's profile picture"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-30"></div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-all animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown className="w-5 sm:w-6 h-5 sm:h-6" />
      </button>
    </section>
  )
}
