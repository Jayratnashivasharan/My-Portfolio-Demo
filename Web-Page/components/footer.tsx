"use client"

export default function Footer() {
  return (
    <footer className="bg-slate-950/50 border-t border-cyan-400/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Honey Shivasharan
            </h3>
            <p className="text-gray-400 text-sm">Building beautiful digital experiences</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Projects", "Skills", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Social</h4>
            <ul className="space-y-2">
              {["LinkedIn", "GitHub", "Twitter", "Instagram"].map((social) => (
                <li key={social}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 bg-slate-800 border border-cyan-400/30 rounded text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 text-sm mb-2"
            />
            <button className="w-full px-3 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 rounded font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-cyan-400/20 pt-8">
          <p className="text-center text-gray-400 text-sm">© 2025 Honey Shivasharan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
