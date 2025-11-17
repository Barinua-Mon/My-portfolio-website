"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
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

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution built with Next.js.",
      image: "/the-wild-oasis.png",
      tags: ["Supabase", "Tailwind Css", "Next.js"],
      github: "https://github.com/Barinua-Mon/The-wild-oasis-website",
      live: "https://the-wild-oasis-website-delta-lovat.vercel.app",
    },
    {
      title: "The job board website",
      description:
        "A job board website that connects Bussiness owners and contractors with potential employees.",
      image: "/the-job-board-1.png",
      tags: ["Next.js", "Supabase", "Tailwind Css"],
      github: "https://github.com/Barinua-Mon/The-job-board-website",
      live: "https://the-job-board-website.vercel.app",
    },
    {
      title: "React Movie App ",
      description:
        "A Movie app where you can search, rate and also displays a list of watched movies.",
      image: "/usePopcon.png",
      tags: ["React", "Css Module"],
      github: "https://github.com/Barinua-Mon/Movie-App",
      live: "https://movie-app-alpha-rosy.vercel.app",
    },
  ]

  return (
    <section id="projects" ref={sectionRef} className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl w-full">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto text-balance px-2">
              A selection of my personal projects showcasing expertise with MERN Stack, Next.js, and Tailwind CSS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`overflow-hidden hover:shadow-xl transition-all duration-300 group animate-scale-in flex flex-col`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <h3 className="text-lg sm:text-2xl font-semibold mb-2 sm:mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs sm:text-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3 flex-col xs:flex-row">
                    <Button variant="outline" size="sm" asChild className="text-xs sm:text-sm bg-transparent">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" asChild className="text-xs sm:text-sm">
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
