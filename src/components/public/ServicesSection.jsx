import { useServices } from "../../hooks/useServices";
import ServiceCard from "./ServiceCard";
import { formatPriceCOP } from "../../lib/formatters";
import { useSiteConfig } from "../../hooks/useSiteConfig";

export default function ServicesSection() {
  const { items, loading } = useServices({ onlyActive: true });
  const { config } = useSiteConfig();

  const deliveryCost = config?.deliveryCost ?? 10000;
  const freeThreshold = config?.freeDeliveryThreshold ?? 80000;
  const whatsappNumber = config?.whatsappNumber ?? "+573001234567";

  return (
    <section id="servicios" className="mx-auto max-w-6xl px-4 py-16">
      <div>
        <h2 className="font-serif text-3xl">Servicios y Precios</h2>
        <p className="mt-2 text-sm opacity-80">
          Precios claros, productos de alta calidad y atención personalizada.
        </p>
      </div>

      {/* Domicilio */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border p-6 shadow-sm bg-[var(--surface)] border-[var(--border-soft)]">
          <h3 className="font-serif text-xl">Servicio a domicilio</h3>
          <p className="mt-2 text-sm opacity-80">
            Costo de domicilio: <b>{formatPriceCOP(deliveryCost)}</b>
          </p>
          <p className="mt-1 text-sm opacity-80">
            Gratis en compras superiores a <b>{formatPriceCOP(freeThreshold)}</b>
          </p>
        </div>

        <div className="rounded-2xl border p-6 shadow-sm bg-[var(--surface)] border-[var(--border-soft)]">
          <h3 className="font-serif text-xl">🎉 Domicilio GRATIS</h3>
          <p className="mt-2 text-sm opacity-80">
            En compras superiores a <b>{formatPriceCOP(freeThreshold)}</b>.
          </p>
          <p className="mt-1 text-sm opacity-80">
            ¡Agenda hoy y asegura tu cupo!
          </p>
        </div>
      </div>

      {loading ? (
        <p className="mt-10 opacity-80">Cargando servicios…</p>
      ) : items.length === 0 ? (
        <p className="mt-10 opacity-80">
          Aún no hay servicios activos. Agrégalos desde el panel admin.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      )}
    </section>
  );
}
