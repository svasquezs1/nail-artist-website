import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import HeroSection from "../../components/public/HeroSection";
import WhatsAppButton from "../../components/public/WhatsAppButton";
import ContactForm from "../../components/public/ContactForm";
import PortfolioSection from "../../components/public/PortfolioSection";
import ServicesSection from "../../components/public/ServicesSection";
import FAQSection from "../../components/public/FAQSection";
import AboutSection from "../../components/public/AboutSection";


export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--app-bg)]">
      <Navbar />
      <main>
        <HeroSection />
        
        <AboutSection />

        <ServicesSection />

        <PortfolioSection />

        <FAQSection />

        <section id="contacto" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-serif text-3xl">Contacto</h2>
          <p className="mt-2 opacity-80">
            Déjame tus datos y te respondo lo antes posible.
          </p>

          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl border p-6 shadow-sm">
              <ContactForm />
            </div>

            <div className="rounded-2xl border p-6 shadow-sm">
              <h3 className="font-serif text-xl">Información</h3>
              <ul className="mt-4 space-y-2 text-sm opacity-90">
                <li><b>Teléfono:</b> +57 300 123 4567</li>
                <li><b>Horarios:</b> Lun–Sáb 9:00am – 6:00pm</li>
                <li><b>Dirección:</b> Medellín, Colombia</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
