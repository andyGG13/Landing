export function Footer() {
  return (
    <footer className="bg-navy py-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <a href="/" className="font-serif text-white/80 text-sm block hover:text-white transition-colors mb-2">
            Daniel Koch · Webdesign Regensburg
          </a>
          <a href="mailto:daniel.koch018@gmail.com" className="text-electric-blue hover:text-electric-blue/80 text-sm transition-colors">
            daniel.koch018@gmail.com
          </a>
        </div>
        <div className="flex items-center gap-4 text-white/60 text-sm">
          <a href="/" className="hover:text-white transition-colors">Startseite</a>
          <span>·</span>
          <a href="/impressum" className="hover:text-white transition-colors">Impressum</a>
          <span>·</span>
          <a href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</a>
          <span>·</span>
          <span>© 2025</span>
        </div>
      </div>
    </footer>
  )
}
