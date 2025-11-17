"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Experience() {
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

  const experiences = [
    {
      title: "Senior Frontend Engineer",
      company: "Tech Company",
      period: "2024 — Present",
      description:
        "Leading frontend development and building accessible UI components for a modern web platform. Collaborating with cross-functional teams to deliver exceptional user experiences.",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Full Stack Developer",
      company: "Digital Agency",
      period: "2022 — 2024",
      description:
        "Developed full-stack applications for various clients, from startups to large corporations. Focused on performance optimization and scalable architecture.",
      skills: ["Node.js", "PostgreSQL", "AWS", "Docker"],
    },
    {
      title: "Frontend Developer",
      company: "Creative Studio",
      period: "2020 — 2022",
      description:
        "Created engaging web experiences with a focus on animation and interactivity. Worked closely with designers to bring creative visions to life.",
      skills: ["JavaScript", "Vue.js", "GSAP", "CSS"],
    },
  ]

  return (
    <section id="experience" ref={sectionRef} className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">Experience</h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              My journey through various roles and companies, building amazing products and learning along the way
            </p>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card
                key={exp.title}
                className={`p-6 sm:p-8 hover:shadow-lg transition-all duration-300 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold mb-1">{exp.title}</h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
