"use client"

import { useEffect, useRef } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null)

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

  const faqs = [
    {
      question: "Wie schnell sehe ich Ergebnisse?",
      answer: "Viele Kunden berichten bereits im ersten Monat mehr Anrufe. Der erste Eindruck wirkt ab Tag 1."
    },
    {
      question: "Was wenn ich keine Ergebnisse sehe?",
      answer: "Dann schauen wir gemeinsam was wir verbessern können. Ich verschwinde nicht nach dem Launch."
    },
    {
      question: "Wie lange dauert es wirklich?",
      answer: "7 Tage nach Freigabe der Demo. Meistens schneller."
    },
    {
      question: "Bin ich an einen Vertrag gebunden?",
      answer: "Der Wartungsvertrag ist monatlich kündbar — jederzeit, ohne Fristen."
    }
  ]

  return (
    <section 
      id="faq"
      ref={sectionRef}
      className="bg-white py-24 md:py-36 relative -mt-px"
    >
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="scroll-animate inline-block text-electric-blue text-xs md:text-sm font-semibold tracking-widest mb-6">
            HÄUFIGE FRAGEN
          </span>
          
          <h2 className="scroll-animate font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight">
            Alles was Sie wissen möchten
          </h2>
        </div>
        
        <div className="scroll-animate">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border">
                <AccordionTrigger className="text-left font-serif text-lg font-semibold text-navy py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
      
    </section>
  )
}
