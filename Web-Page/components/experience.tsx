"use client"

import { useEffect, useRef, useState } from "react"

export default function Experience() {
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

  const experiences = [
    {
      title: "Senior Full-Stack Developer",
      company: "Tech Innovations Inc.",
      period: "2022 - Present",
      desc: "Leading development of scalable web applications and mentoring junior developers",
    },
    {
      title: "Full-Stack Developer",
      company: "Digital Solutions Ltd.",
      period: "2020 - 2022",
      desc: "Built and maintained multiple SaaS platforms with focus on user experience",
    },
    {
      title: "Frontend Developer",
      company: "Creative Agency Pro",
      period: "2019 - 2020",
      desc: "Developed responsive web interfaces and interactive components",
    },
    {
      title: "Junior Developer",
      company: "StartUp Hub",
      period: "2018 - 2019",
      desc: "Started career working on various web development projects",
    },
  ]

  return (
    <section id="experience" ref={ref} className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Experience</h2>
          <p className="text-gray-400 text-lg">My professional journey and achievements</p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative pl-8 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[-20px]"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-2 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full border-4 border-slate-950 shadow-lg shadow-cyan-500/50" />

              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-2 top-8 w-0.5 h-24 bg-gradient-to-b from-cyan-400/50 to-transparent" />
              )}

              <div className="p-6 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                <h3 className="text-xl font-bold text-cyan-400 mb-1">{exp.title}</h3>
                <p className="text-white font-semibold mb-1">{exp.company}</p>
                <p className="text-gray-400 text-sm mb-3">{exp.period}</p>
                <p className="text-gray-300">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
