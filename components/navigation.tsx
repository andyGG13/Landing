"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { useNavigation } from "@/lib/navigation-context"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const { mobileMenuOpen, setMobileMenuOpen } = useNavigation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  const closeMenu = () => {
    setMobileMenuOpen(false)
  }

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || mobileMenuOpen
            ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-navy/5 py-3" 
            : "bg-transparent py-4"
        )}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <a 
            href="/"
            className={cn(
              "font-serif font-semibold text-base md:text-lg transition-colors duration-300 hover:opacity-80",
              scrolled || mobileMenuOpen ? "text-navy" : "text-white"
            )}
          >
            Daniel Koch · Webdesign Regensburg
          </a>
          
          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <a
              href="#process"
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                scrolled ? "text-navy hover:text-electric-blue" : "text-white/80 hover:text-white"
              )}
            >
              Ablauf
            </a>
            <a
              href="#pricing"
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                scrolled ? "text-navy hover:text-electric-blue" : "text-white/80 hover:text-white"
              )}
            >
              Preise
            </a>
            <a
              href="#faq"
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                scrolled ? "text-navy hover:text-electric-blue" : "text-white/80 hover:text-white"
              )}
            >
              FAQ
            </a>
            <a
              href="#contact"
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                scrolled ? "text-navy hover:text-electric-blue" : "text-white/80 hover:text-white"
              )}
            >
              Kontakt
            </a>
          </div>
          
          <a
            href="#contact"
            className={cn(
              "hidden md:inline-flex font-medium px-5 py-2.5 rounded-lg transition-all duration-300 text-sm",
              scrolled
                ? "bg-electric-blue hover:bg-electric-blue-hover text-white"
                : "bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20"
            )}
          >
            Mehr Kunden anfragen
          </a>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 h-10 w-10 flex items-center justify-center cursor-pointer z-50"
            aria-label="Menü"
          >
            {mobileMenuOpen ? (
              <X className={cn("w-6 h-6", scrolled || mobileMenuOpen ? "text-navy" : "text-white")} />
            ) : (
              <Menu className={cn("w-6 h-6", scrolled || mobileMenuOpen ? "text-navy" : "text-white")} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-gray-900 z-40 flex flex-col animate-fade-in overflow-hidden">
          {/* Menu Items */}
          <div className="flex-1 flex flex-col justify-start pt-8 px-6 space-y-6">
            <a
              href="#process"
              onClick={closeMenu}
              className="text-gray-200 font-medium text-lg hover:text-white transition-colors duration-200"
            >
              Ablauf
            </a>
            <a
              href="#pricing"
              onClick={closeMenu}
              className="text-gray-200 font-medium text-lg hover:text-white transition-colors duration-200"
            >
              Preise
            </a>
            <a
              href="#faq"
              onClick={closeMenu}
              className="text-gray-200 font-medium text-lg hover:text-white transition-colors duration-200"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="text-gray-200 font-medium text-lg hover:text-white transition-colors duration-200"
            >
              Über mich
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="text-gray-200 font-medium text-lg hover:text-white transition-colors duration-200"
            >
              Kontakt
            </a>
          </div>

          {/* CTA Button */}
          <div className="px-6 py-8 border-t border-gray-700">
            <a
              href="#contact"
              onClick={closeMenu}
              className="block text-center bg-electric-blue hover:bg-electric-blue-hover text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg shadow-lg"
            >
              Demo anfragen
            </a>
          </div>
        </div>
      )}
    </>
  )
}
