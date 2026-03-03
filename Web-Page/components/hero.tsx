"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"
          style={{
            left: `${mousePosition.x / 50}px`,
            top: `${mousePosition.y / 50}px`,
            transition: "all 0.3s ease-out",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-6 animate-slideInLeft">
          <div className="inline-block">
            <span className="text-cyan-400 text-sm font-semibold tracking-widest">WELCOME TO MY PORTFOLIO</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Honey
            </span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed max-w-lg">
            A passionate full-stack developer crafting beautiful, functional digital experiences. I combine creative
            design with powerful code to bring ideas to life.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 rounded-full font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
              View My Work
            </button>
            <button className="px-8 py-3 border border-cyan-400 text-cyan-400 rounded-full font-bold hover:bg-cyan-400/10 transition-all duration-300">
              Download CV
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            {[
              { number: "50+", label: "Projects" },
              { number: "5+", label: "Years" },
              { number: "100+", label: "Clients" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-cyan-400">{stat.number}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Profile Image */}
        <div className="relative h-96 md:h-full flex items-center justify-center animate-slideInRight">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Glowing border */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-3xl blur-3xl opacity-50 animate-pulse" />

            {/* Image Container */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl overflow-hidden border border-cyan-400/30 shadow-2xl">
              <Image src="/professional-developer-portrait.png" alt="Honey Shivasharan" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
