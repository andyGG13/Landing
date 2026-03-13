"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ClientLayout } from "@/app/client-layout"

export default function Impressum() {
  return (
    <ClientLayout>
      <>
        <Navigation />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-12">
            Impressum
          </h1>

          <div className="prose prose-sm md:prose-base max-w-none prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-6 prose-headings:text-navy prose-headings:font-serif prose-headings:font-bold">
            <h2>Angaben gemäß § 5 TMG</h2>
            <p>
              Daniel Koch<br />
              Webdesign<br />
              Regensburg<br />
              Deutschland
            </p>

            <h2>Kontakt</h2>
            <p>
              E-Mail: daniel.koch018@gmail.com
            </p>

            <h2>Redaktionell verantwortlich</h2>
            <p>
              Daniel Koch
            </p>

            <h2>Haftung für Inhalte</h2>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>

            <h2>Haftung für Links</h2>
            <p>
              Unsere Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
            </p>

            <h2>Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des Autors oder Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
            </p>

            <h2>Datenschutz</h2>
            <p>
              Informationen zu unserer Datenschutzerklärung finden Sie unter unserer <a href="/datenschutz" className="text-electric-blue hover:text-electric-blue/80 transition-colors">Datenschutzerklärung</a>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      </>
    </ClientLayout>
  )
}
