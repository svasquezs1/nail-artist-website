export default function PortfolioModal({ open, item, onClose }) {
  if (!open || !item) return null;

  const phone = "+573001234567";
  const text = encodeURIComponent(
    `Hola 💅✨ Me gustaría agendar este diseño: "${item.title}". Técnica: ${item.technique}, Estilo: ${item.style}.`
  );
  const wa = `https://wa.me/${phone.replace("+", "")}?text=${text}`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-slate-950">
        <div className="flex items-center justify-between border-b p-4">
          <h3 className="font-serif text-xl">{item.title}</h3>
          <button
            onClick={onClose}
            className="rounded-xl border px-3 py-2 text-sm hover:opacity-80"
          >
            Cerrar
          </button>
        </div>

        <div className="grid gap-6 p-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-slate-900">
                {item.technique}
              </span>
              <span className="rounded-full border px-3 py-1 text-xs">
                {item.style}
              </span>
            </div>

            <p className="mt-4 text-sm opacity-90">{item.description}</p>

            <div className="mt-6 grid gap-3 text-sm">
              <div className="rounded-xl border p-4">
                <p className="opacity-80">Duración estimada</p>
                <p className="mt-1 font-medium">
                  {item.duration || 60} {item.durationUnit || "minutos"}
                </p>
              </div>

              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-black px-5 py-3 text-center text-white hover:opacity-90 dark:bg-white dark:text-black"
              >
                Agendar este diseño por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
