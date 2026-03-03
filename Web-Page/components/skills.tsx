"use client"

import { useEffect, useRef, useState } from "react"

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "Docker", "AWS", "Vercel", "Figma"],
    },
  ]

  const AnimatedSkillBar = ({ skill, delay }: { skill: string; delay: number }) => (
    <div
      className={`transition-all duration-700 delay-${delay * 100}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0)" : "translateX(-20px)",
        transitionDelay: `${delay * 100}ms`,
      }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-300 font-medium">{skill}</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
          style={{
            width: "85%",
            animation: isVisible ? `slideWidth 1.5s ease-out ${delay * 100}ms forwards` : "none",
          }}
        />
      </div>
    </div>
  )

  return (
    <section id="skills" ref={ref} className="py-20 px-4 relative">
      <style>{`
        @keyframes slideWidth {
          from { width: 0; }
          to { width: 85%; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Expertise</h2>
          <p className="text-gray-400 text-lg">Technologies and tools I master</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className={`p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${catIndex * 150}ms`,
              }}
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-6">{category.category}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <AnimatedSkillBar key={skill} skill={skill} delay={catIndex * 3 + skillIndex} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
