import { useSiteConfig } from "../../hooks/useSiteConfig";

const DEFAULT_SPECIALTIES = [
  { title: "Uñas acrílicas", desc: "Estructura, resistencia y acabado impecable." },
  { title: "Semipermanente", desc: "Brillo duradero y aspecto natural por semanas." },
  { title: "Nail art", desc: "Diseños personalizados según tu estilo." },
  { title: "Pedicura spa", desc: "Cuidado completo e hidratación profunda." },
];

export default function AboutSection() {
  const { config, loading } = useSiteConfig();

  const profilePhoto =
    config?.profilePhotoUrl ||
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80";

  const aboutMe =
    config?.aboutMe ||
    "Soy María González, manicurista profesional certificada con más de 8 años de experiencia. Mi pasión es crear diseños únicos que reflejen la personalidad de cada cliente. Trabajo con productos de alta calidad y me mantengo en constante actualización para ofrecerte técnicas modernas, seguras y duraderas.";

  const specialties = DEFAULT_SPECIALTIES;

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        {/* Foto */}
        <div className="overflow-hidden rounded-2xl border shadow-sm bg-[var(--surface)] border-[var(--border-soft)]">
          <img
            src={profilePhoto}
            alt="Foto de perfil"
            className="h-[420px] w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Texto */}
        <div>
          <h2 className="font-serif text-3xl">Sobre mí</h2>

          {loading ? (
            <p className="mt-4 opacity-80">Cargando información…</p>
          ) : (
            <p className="mt-4 text-sm leading-7 opacity-90">{aboutMe}</p>
          )}

          {/* Especialidades */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {specialties.map((s) => (
              <div key={s.title} className="rounded-2xl border p-5 shadow-sm">
                <p className="font-medium">{s.title}</p>
                <p className="mt-1 text-sm opacity-80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
