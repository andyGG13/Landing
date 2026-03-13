"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-animate").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("visible")
              }, i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setFormData({ name: "", email: "", phone: "", message: "" })
        }, 3000)
      } else {
        console.error('Fehler beim Versenden')
      }
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-gradient-to-br from-navy via-navy to-navy-dark py-24 md:py-40 relative overflow-hidden -mt-px"
    >
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6 opacity-0 animate-fade-in">
            KONTAKT
          </span>

          <h2 className="scroll-animate font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Lass uns dein Business wachsen lassen
          </h2>

          <p className="scroll-animate text-white/70 text-lg md:text-xl max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Schreib mir eine kurze Nachricht oder ruf mich direkt an. Ich helfe dir, mehr Kunden zu erreichen.
          </p>
        </div>

        {/* Contact Form Only */}
        <div className="scroll-animate opacity-0 animate-fade-in max-w-2xl mx-auto px-2 md:px-0" style={{ animationDelay: "0.25s" }}>
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl border border-electric-blue/30 rounded-2xl p-6 md:p-10 hover:border-electric-blue/50 transition-all duration-300 shadow-2xl shadow-navy/20">
            {/* Email Display */}
            <div className="text-center border-b border-electric-blue/20 pb-4 md:pb-6 mb-2">
              <p className="text-white/70 text-sm mb-3">Oder schreib mir direkt:</p>
              <a href="mailto:daniel.koch018@gmail.com" className="text-electric-blue hover:text-electric-blue/80 font-semibold hover:underline transition-colors text-lg">
                daniel.koch018@gmail.com
              </a>
            </div>

            {/* Name */}
            <div>
              <label className="block text-white font-semibold mb-2.5 text-sm">Dein Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-electric-blue/40 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-electric-blue/80 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all duration-300"
                placeholder="Max Mustermann"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-white font-semibold mb-2.5 text-sm">E-Mail *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-electric-blue/40 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-electric-blue/80 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all duration-300"
                placeholder="deine@email.de"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-white font-semibold mb-2.5 text-sm">Telefon</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-white/10 border border-electric-blue/40 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-electric-blue/80 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all duration-300"
                placeholder="+49 XXX XXXX XXX"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-white font-semibold mb-2.5 text-sm">Deine Nachricht *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full bg-white/10 border border-electric-blue/40 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-electric-blue/80 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all duration-300 resize-none"
                placeholder="Erzähl mir kurz von deinem Business..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-electric-blue to-electric-blue/90 hover:from-electric-blue/90 hover:to-electric-blue text-white font-semibold py-3.5 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group hover:shadow-2xl hover:shadow-electric-blue/40 transform hover:scale-105 mt-8"
            >
              <span>Nachricht senden</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Success Message */}
            {submitted && (
              <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-200 text-center text-sm animate-pulse font-medium">
                ✓ Danke! Ich melde mich in Kürze bei dir.
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
      `}</style>
    </section>
  )
}
