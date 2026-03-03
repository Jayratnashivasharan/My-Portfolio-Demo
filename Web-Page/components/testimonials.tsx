"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export default function Testimonials() {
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

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, Tech Startup",
      image: "/professional-woman-diverse.png",
      text: "Honey transformed our vision into a stunning, functional product. Professional and detail-oriented!",
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      image: "/professional-man.jpg",
      text: "Exceptional developer. Delivered beyond expectations and solved complex problems creatively.",
    },
    {
      name: "Emma Davis",
      role: "Founder, Design Agency",
      image: "/professional-woman-portrait.png",
      text: "Amazing to work with. Great communication, highly skilled, and truly cares about the project.",
    },
  ]

  return (
    <section ref={ref} className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What People Say</h2>
          <p className="text-gray-400 text-lg">Testimonials from satisfied clients and collaborators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-cyan-400/30">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
