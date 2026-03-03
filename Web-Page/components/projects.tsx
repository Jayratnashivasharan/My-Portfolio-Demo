"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export default function Projects() {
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

  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "Full-stack online store with payment integration",
      image: "/ecommerce-dashboard.png",
      tags: ["React", "Node.js", "Stripe", "MongoDB"],
      link: "#",
    },
    {
      title: "SaaS Analytics Tool",
      desc: "Real-time data visualization and reporting system",
      image: "/analytics-dashboard.png",
      tags: ["Next.js", "PostgreSQL", "Chart.js", "Tailwind"],
      link: "#",
    },
    {
      title: "Social Media App",
      desc: "Connect, share, and engage with community",
      image: "/social-media-interface.png",
      tags: ["React Native", "Firebase", "Redux"],
      link: "#",
    },
    {
      title: "AI Chat Assistant",
      desc: "Intelligent conversational interface",
      image: "/ai-chatbot-interface.png",
      tags: ["Next.js", "OpenAI", "TypeScript"],
      link: "#",
    },
    {
      title: "Project Management Hub",
      desc: "Collaborative team workspace and task tracking",
      image: "/project-management-tool.png",
      tags: ["React", "Firebase", "Tailwind CSS"],
      link: "#",
    },
    {
      title: "Portfolio Generator",
      desc: "Create stunning portfolios in minutes",
      image: "/portfolio-builder.jpg",
      tags: ["Next.js", "Prisma", "PostgreSQL"],
      link: "#",
    },
  ]

  return (
    <section id="projects" ref={ref} className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 text-lg">Showcasing my best work and accomplishments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative bg-slate-800/30 rounded-2xl overflow-hidden border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{project.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link Button */}
                <a
                  href={project.link}
                  className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-semibold group-hover:gap-2 gap-1"
                >
                  View Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
