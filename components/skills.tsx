"use client"

import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"

const SKILLS = [
  { name: "MongoDB", icon: "🍃", color: "from-green-400 to-green-600" },
  { name: "Node.js", icon: "⬢", color: "from-emerald-400 to-emerald-600" },
  { name: "React", icon: "⚛️", color: "from-cyan-400 to-cyan-600" },
  { name: "Tailwind CSS", icon: "🎨", color: "from-blue-400 to-blue-600" },
  { name: "Next.js", icon: "▲", color: "from-slate-400 to-slate-600" },
  { name: "Git", icon: "📦", color: "from-orange-400 to-orange-600" },
  { name: "TypeScript", icon: "𝐓𝐒", color: "from-blue-500 to-blue-700" },
  { name: "Postman", icon: "📮", color: "from-orange-500 to-orange-700" },
  { name: "Express", icon: "⚡", color: "from-gray-400 to-gray-600" },
  { name: "Redux", icon: "🔄", color: "from-purple-400 to-purple-600" },
  { name: "WebSocket", icon: "🔌", color: "from-indigo-400 to-indigo-600" },
  { name: "Redux Thunk", icon: "🎯", color: "from-pink-400 to-pink-600" },
  { name: "PostgreSQL", icon: "🐘", color: "from-blue-400 to-blue-700" },
  { name: "Prisma", icon: "🔷", color: "from-emerald-400 to-emerald-700" },
]

export function Skills() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (inView) {
      setIsVisible(true)
    }
  }, [inView])

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-accent/5"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to build scalable web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {SKILLS.map((skill, index) => (
            <div
              key={skill.name}
              className={`group relative ${isVisible ? "fade-up" : "opacity-0"}`}
              style={{
                animationDelay: isVisible ? `${index * 50}ms` : "0ms",
              }}
            >
              {/* Glow background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${skill.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 group-hover:blur-2xl`}
              />

              {/* Card */}
              <div className="relative h-full bg-card border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-accent hover:shadow-lg hover:scale-105">
                {/* Icon */}
                <div className="text-5xl sm:text-6xl mb-3 transition-transform duration-300 group-hover:scale-125 group-hover:-translate-y-1">
                  {skill.icon}
                </div>

                {/* Skill Name */}
                <h3 className="text-sm sm:text-base font-semibold text-foreground transition-colors duration-300 group-hover:text-accent">
                  {skill.name}
                </h3>

                {/* Decorative line */}
                <div className="w-0 h-0.5 bg-gradient-to-r from-accent to-primary mt-3 transition-all duration-300 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="mt-16 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-full opacity-30" />
        </div>
      </div>
    </section>
  )
}
