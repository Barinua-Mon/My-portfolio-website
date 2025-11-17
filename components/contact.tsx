"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted")
  }

  return (
    <section id="contact" ref={sectionRef} className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-4xl w-full">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance">
              Let's Connect
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-balance px-2">
              I'm always interested in collaborating on exciting projects. Whether you have an opportunity or just want
              to chat about web development, feel free to reach out!
            </p>
          </div>

          <Card className="p-4 sm:p-6 md:p-8 animate-scale-in">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs sm:text-sm font-medium text-foreground">
                    Name
                  </label>
                  <Input id="name" placeholder="Your name" required className="w-full text-sm" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs sm:text-sm font-medium text-foreground">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="your@email.com" required className="w-full text-sm" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs sm:text-sm font-medium text-foreground">
                  Subject
                </label>
                <Input id="subject" placeholder="What's this about?" required className="w-full text-sm" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs sm:text-sm font-medium text-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="w-full resize-none text-sm"
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
                Send Message
              </Button>
            </form>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6 text-sm sm:text-base">Or connect with me on social media</p>
            <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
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
                href="mailto:mbmarshall002@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent/10 rounded-lg"
                aria-label="Email"
              >
                <Mail className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 text-center text-xs sm:text-sm text-muted-foreground">
            <p>© 2025 Marshal. Built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
