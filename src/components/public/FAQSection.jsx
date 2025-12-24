import { useState } from "react";
import { useFAQs } from "../../hooks/useFAQs";

const FALLBACK_FAQS = [
  {
    question: "¿Cuánto dura el semipermanente?",
    answer: "En promedio dura entre 2 y 3 semanas, dependiendo del crecimiento de la uña y los cuidados diarios.",
  },
  {
    question: "¿Qué cuidados debo tener después de la manicura?",
    answer: "Evita químicos fuertes sin guantes, hidrata cutículas a diario y no uses las uñas como herramienta.",
  },
  {
    question: "¿Qué productos utilizas?",
    answer: "Trabajo con productos profesionales de alta calidad, priorizando seguridad, duración y acabado.",
  },
  {
    question: "¿Cómo funcionan las cancelaciones?",
    answer: "Puedes cancelar o reprogramar con al menos 24 horas de anticipación para evitar perder el cupo.",
  },
  {
    question: "¿Haces diseños personalizados?",
    answer: "Sí, puedes enviarme una referencia por WhatsApp y te confirmo tiempo y precio según el diseño.",
  },
];

export default function FAQSection() {
  const { items, loading } = useFAQs({ publicMode: true });
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = !loading && items.length > 0 ? items : FALLBACK_FAQS;

  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-serif text-3xl">Preguntas frecuentes</h2>
      <p className="mt-2 text-sm opacity-80">
        Resolvemos dudas comunes sobre duración, cuidados, productos y reservas.
      </p>

      {loading && (
        <p className="mt-8 opacity-80">Cargando preguntas…</p>
      )}

      <div className="mt-10 grid gap-3">
        {faqs.map((f, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={f.id || idx} className="rounded-2xl border">
              <button
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
              >
                <span className="font-medium">{f.question}</span>
                <span className="text-xl leading-none">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="border-t p-5 pt-4 text-sm opacity-90">
                  {f.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
