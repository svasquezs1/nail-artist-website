import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { serverTimestamp } from "firebase/firestore";
import { addDocument } from "../../services/firestore";
import { contactSchema } from "../../lib/validators";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      await addDocument("contactMessages", {
        ...values,
        isRead: false,
        createdAt: serverTimestamp(),
      });

      toast.success("¡Mensaje enviado! Te responderé pronto.");
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error("No se pudo enviar el mensaje. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 grid gap-4">
      <div className="grid gap-1">
        <label className="text-sm">Nombre</label>
        <input
          className="rounded-xl border bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
          placeholder="Tu nombre"
          {...form.register("name")}
        />
        {form.formState.errors.name && (
          <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="grid gap-1 sm:grid-cols-2 sm:gap-4">
        <div className="grid gap-1">
          <label className="text-sm">Email</label>
          <input
            className="rounded-xl border bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
            placeholder="tucorreo@email.com"
            {...form.register("email")}
          />
          {form.formState.errors.email && (
            <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div className="grid gap-1">
          <label className="text-sm">Teléfono</label>
          <input
            className="rounded-xl border bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
            placeholder="+57 300 123 4567"
            {...form.register("phone")}
          />
          {form.formState.errors.phone && (
            <p className="text-sm text-red-500">{form.formState.errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-sm">Mensaje</label>
        <textarea
          className="min-h-[120px] rounded-xl border bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
          placeholder="Cuéntame qué servicio deseas y en qué fecha…"
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <p className="text-sm text-red-500">{form.formState.errors.message.message}</p>
        )}
      </div>

      <button
        disabled={loading}
        className="rounded-xl bg-black px-5 py-3 text-white hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-black"
      >
        {loading ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
