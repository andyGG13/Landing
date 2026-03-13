"use client"

import { MessageCircle } from "lucide-react"
import { useNavigation } from "@/lib/navigation-context"

export function WhatsAppButton() {
  const { mobileMenuOpen } = useNavigation()

  if (mobileMenuOpen) {
    return null
  }

  return (
    <a
      href="#contact"
      className="md:hidden fixed bottom-6 right-4 z-50 w-14 h-14 bg-electric-blue hover:bg-electric-blue/90 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:shadow-[0_0_25px_rgba(37,99,246,0.5)] hover:scale-110 animate-bounce-subtle"
      aria-label="Zum Kontaktformular"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  )
}
