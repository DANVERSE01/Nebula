/**
 * Footer Component
 * Design: Company information, links, and branding
 * - Geometric logo grid
 * - Multiple footer columns
 * - Social links
 * - Copyright info
 */
export default function Footer() {
  return (
    <footer className="relative w-full bg-zinc-900/30 pt-24 pb-8 border-t border-white/5 backdrop-blur-sm z-20">
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Geometric Grid Logo */}
            <div className="grid grid-cols-3 gap-3 w-fit mb-10 opacity-90 hover:opacity-100 transition-opacity duration-500">
              <div className="w-3 h-3 bg-orange-500 transform rotate-45"></div>
              <div className="w-3 h-3 bg-zinc-700 transform rotate-45"></div>
              <div className="w-3 h-3 bg-zinc-800 transform rotate-45"></div>
              <div className="w-3 h-3 bg-zinc-700 transform rotate-45"></div>
              <div className="w-3 h-3 bg-white transform rotate-45 shadow-[0_0_15px_rgba(255,255,255,0.3)]"></div>
              <div className="w-3 h-3 bg-zinc-700 transform rotate-45"></div>
              <div className="w-3 h-3 bg-zinc-800 transform rotate-45"></div>
              <div className="w-3 h-3 bg-zinc-700 transform rotate-45"></div>
              <div className="w-3 h-3 bg-orange-500 transform rotate-45"></div>
            </div>

            <h3 className="text-2xl font-semibold text-white tracking-tight font-manrope mb-4">Nebula</h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              The Web3 infrastructure platform built for protocols that want to scale securely and efficiently.
            </p>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid md:grid-cols-3 gap-12">
            {/* Product */}
            <div>
              <h4 className="text-sm font-semibold text-white tracking-tight font-manrope mb-4 uppercase">Product</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Roadmap</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-sm font-semibold text-white tracking-tight font-manrope mb-4 uppercase">Resources</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-white tracking-tight font-manrope mb-4 uppercase">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
          <p className="text-xs text-zinc-500">
            © 2024 Nebula. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.02c0-2.7 1.65-4.18 4.07-4.18 1.16 0 2.16.09 2.45.13v2.84h-1.68c-1.32 0-1.57.63-1.57 1.55V9.25h3.14l-.41 3.54h-2.73V20" />
              </svg>
            </a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
              </svg>
            </a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
