"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export default function About() {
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

  return (
    <section id="about" ref={ref} className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover my journey, passion, and what drives my work
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Image */}
          <div className="relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-2xl blur-2xl" />
            <div className="relative h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-cyan-400/30">
              <Image src="/developer-workspace.jpg" alt="About" fill className="object-cover" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">Turning Ideas Into Digital Reality</h3>

            <p className="text-gray-400 leading-relaxed">
              With over 5 years of experience in full-stack development, I've had the privilege of working with
              startups, agencies, and enterprise clients. My passion lies in creating seamless digital experiences that
              not only look stunning but also perform flawlessly.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I specialize in modern web technologies including React, Next.js, Node.js, and cloud solutions. Every
              project I undertake is a collaborative journey where I combine strategic thinking with technical
              excellence.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { icon: "⚡", title: "Fast & Responsive", desc: "Performance optimized" },
                { icon: "🎨", title: "Beautiful Design", desc: "Modern aesthetics" },
                { icon: "🔒", title: "Secure", desc: "Industry standards" },
                { icon: "♿", title: "Accessible", desc: "For everyone" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-4 bg-slate-800/50 rounded-lg border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                >
                  <p className="text-2xl mb-2">{item.icon}</p>
                  <p className="font-semibold text-white text-sm">{item.title}</p>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
