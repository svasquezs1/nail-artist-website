import { formatPriceCOP, formatPhoneToWa } from "../../lib/formatters";

export default function ServiceCard({ service, whatsappNumber }) {
  const waPhone = formatPhoneToWa(whatsappNumber || "+573001234567");

  const text = encodeURIComponent(
    `Hola 💅✨ Quiero agendar el servicio: "${service.name}".\nPrecio: ${formatPriceCOP(service.price)}\nDuración: ${service.duration} ${service.durationUnit}`
  );

  const wa = `https://wa.me/${waPhone}?text=${text}`;

  return (
    <div className="rounded-2xl border p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-slate-900">
            {service.category}
          </span>
          <h3 className="mt-3 font-serif text-xl">{service.name}</h3>
        </div>

        <div className="text-right">
          <p className="text-sm opacity-70">Desde</p>
          <p className="text-lg font-semibold">{formatPriceCOP(service.price)}</p>
        </div>
      </div>

      <p className="mt-3 text-sm opacity-80">{service.description}</p>

      <div className="mt-4 flex items-center justify-between text-sm opacity-90">
        <span>
          ⏱ {service.duration} {service.durationUnit}
        </span>
      </div>

      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="mt-5 block rounded-xl bg-black px-4 py-3 text-center text-white hover:opacity-90 dark:bg-white dark:text-black"
      >
        Agendar por WhatsApp
      </a>
    </div>
  );
}
