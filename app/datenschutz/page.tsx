"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ClientLayout } from "@/app/client-layout"

export default function Datenschutz() {
  return (
    <ClientLayout>
      <>
        <Navigation />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-12">
            Datenschutzerklärung
          </h1>

          <div className="prose prose-sm md:prose-base max-w-none prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-6 prose-headings:text-navy prose-headings:font-serif prose-headings:font-bold">
            <h2>1. Datenschutz auf einen Blick</h2>
            <h3>Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten geschieht, wenn Sie diese Website besuchen. Personenbezogene Daten sind dabei alle Daten, durch die Sie persönlich identifiziert werden können.
            </p>

            <h2>2. Allgemeine Hinweise und Pflichtinformationen</h2>
            <h3>Datenschutz</h3>
            <p>
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>

            <h2>3. Datenerfassung auf dieser Website</h2>
            <h3>Kontaktformular</h3>
            <p>
              Wenn Sie uns ein Kontaktformular ausfüllen und abschicken, werden die von Ihnen eingegebenen Daten übertragen und verarbeitet. Die Daten werden verwendet, um Sie zu kontaktieren und Ihre Anfrage zu bearbeiten.
            </p>
            <p>
              Rechtsgrundlage für die Verarbeitung ist Ihre Einwilligung gemäß Art. 6 Abs. 1 a) DSGVO oder unser berechtigtes Interesse an der Beantwortung Ihrer Anfragen gemäß Art. 6 Abs. 1 f) DSGVO.
            </p>

            <h3>Server-Logfiles</h3>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log Files, die Ihr Browser automatisch an uns übermittelt. Dies sind:
            </p>
            <ul>
              <li>Browsertyp und Browserversion</li>
              <li>verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>

            <h2>4. Ihre Rechte</h2>
            <p>
              Sie haben das Recht:
            </p>
            <ul>
              <li>Auskunft über die personenbezogenen Daten zu verlangen (Art. 15 DSGVO)</li>
              <li>Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)</li>
              <li>Löschung Ihre Daten zu verlangen (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO)</li>
              <li>Datenverfügbarkeit zu verlangen (Art. 20 DSGVO)</li>
              <li>Widerspruch gegen die Verarbeitung einzulegen (Art. 21 DSGVO)</li>
            </ul>

            <h2>5. Kontakt</h2>
            <p>
              Haben Sie Fragen zum Datenschutz oder datenschutzrechtliche Anfragen? Kontaktieren Sie uns unter:
            </p>
            <p>
              E-Mail: daniel.koch018@gmail.com
            </p>
          </div>
        </div>
      </main>
      <Footer />
      </>
    </ClientLayout>
  )
}
