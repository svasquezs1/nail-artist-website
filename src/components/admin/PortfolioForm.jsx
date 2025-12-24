import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { portfolioSchema } from "../../lib/validators";
import { NAIL_TECHNIQUES, NAIL_STYLES } from "../../lib/constants";

export default function PortfolioForm({ defaultValues, onSubmit }) {
  const form = useForm({
    resolver: zodResolver(portfolioSchema),
    defaultValues,
  });

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="grid gap-4"
    >
      <input
        placeholder="Título"
        {...form.register("title")}
        className="rounded-xl border px-4 py-3"
      />

      <input
        placeholder="URL de imagen"
        {...form.register("imageUrl")}
        className="rounded-xl border px-4 py-3"
      />

      <textarea
        placeholder="Descripción"
        {...form.register("description")}
        className="rounded-xl border px-4 py-3"
      />

      <select
        {...form.register("technique")}
        className="rounded-xl border px-4 py-3"
      >
        <option value="">Técnica</option>
        {NAIL_TECHNIQUES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <select
        {...form.register("style")}
        className="rounded-xl border px-4 py-3"
      >
        <option value="">Estilo</option>
        {NAIL_STYLES.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>

      <button className="rounded-xl bg-black py-3 text-white dark:bg-white dark:text-black">
        Guardar
      </button>
    </form>
  );
}
