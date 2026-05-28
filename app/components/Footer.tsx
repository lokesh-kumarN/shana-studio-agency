export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="section-container relative z-10">

        {/* Main Footer */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* Branding */}
          <div>

            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Shana Studio
            </h2>

            <p className="text-slate-400 mt-5 leading-relaxed max-w-sm">
              We craft modern digital experiences,
              powerful branding, and creative solutions
              that help businesses grow online.
            </p>

          </div>

          {/* Links */}
          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li>
                <a href="#hero" className="hover:text-white transition-all">
                  Home
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-white transition-all">
                  Services
                </a>
              </li>

              <li>
                <a href="#portfolio" className="hover:text-white transition-all">
                  Portfolio
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white transition-all">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Social */}
          <div>

            <h3 className="text-xl font-semibold mb-5">
              Connect With Us
            </h3>

            <div className="flex gap-4 flex-wrap">

              <button className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 transition-all duration-300">
                Instagram
              </button>

              <button className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 transition-all duration-300">
                LinkedIn
              </button>

              <button className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 transition-all duration-300">
                GitHub
              </button>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-14 pt-8 text-center text-slate-500 text-sm">

          © 2026 Shana Studio. All rights reserved.

        </div>

      </div>
    </footer>
  );
}