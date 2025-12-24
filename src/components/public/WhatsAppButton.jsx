import { useSiteConfig } from "../../hooks/useSiteConfig";
import { formatPhoneToWa } from "../../lib/formatters";

export default function WhatsAppButton() {
  const { config } = useSiteConfig();
  const waPhone = formatPhoneToWa(config?.whatsappNumber || "+573001234567");
  const message = encodeURIComponent("Hola, me gustaría agendar una cita 💅✨");
  const url = `https://wa.me/${waPhone}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 rounded-full bg-green-500 px-4 py-3 text-white shadow-lg hover:opacity-90"
    >
      WhatsApp
    </a>
  );
}

