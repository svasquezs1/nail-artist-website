import { useSiteConfig } from "../../hooks/useSiteConfig";
import { formatPhoneToWa } from "../../lib/formatters";


export default function HeroSection() {
  const { config } = useSiteConfig();

  const businessName = config?.businessName || "Belleza en tus Manos";
  const slogan = config?.slogan || "El arte de embellecer tus uñas con estilo y profesionalismo";
  const years = config?.yearsExperience ?? 8;
  const heroPhoto = config?.heroPhotoUrl || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80";

  const waPhone = formatPhoneToWa(config?.whatsappNumber || "+573001234567");
  const message = encodeURIComponent("Hola, quiero agendar una cita 💅");
  const wa = `https://wa.me/${waPhone}?text=${message}`;

  return (
    <section className="fade-in">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex rounded-full border px-3 py-1 text-xs font-medium text-[var(--accent-gold)] border-[var(--accent-gold)]">
            {years} años de experiencia
          </span>

          <h1 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            {businessName}
          </h1>

          <p className="mt-4 text-base opacity-80">
            {slogan}
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[var(--accent-gold)] px-5 py-3 font-medium text-black hover:opacity-90"
            >
              Agendar Cita
            </a>
            <a
              href="#portfolio"
              className="rounded-xl border px-5 py-3 hover:opacity-90"
            >
              Ver trabajos
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-md">
          <img
            src={heroPhoto}
            alt="Manicurista profesional"
            className="h-[360px] w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
