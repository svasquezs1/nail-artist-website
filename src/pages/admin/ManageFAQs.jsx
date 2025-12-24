import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../components/layout/AdminLayout";
import { useFAQs } from "../../hooks/useFAQs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { faqSchema } from "../../lib/validators";

function FAQForm({ onCreate, saving }) {
  const form = useForm({
    resolver: zodResolver(faqSchema),
    defaultValues: { question: "", answer: "" },
  });

  const submit = async (values) => {
    await onCreate(values);
    form.reset();
  };

  return (
    <form onSubmit={form.handleSubmit(submit)} className="rounded-2xl border p-6 grid gap-3">
      <h2 className="font-serif text-xl">Agregar FAQ</h2>

      <input
        className="rounded-xl border px-4 py-3"
        placeholder="Pregunta"
        {...form.register("question")}
      />
      {form.formState.errors.question && (
        <p className="text-sm text-red-500">{form.formState.errors.question.message}</p>
      )}

      <textarea
        className="rounded-xl border px-4 py-3"
        placeholder="Respuesta"
        {...form.register("answer")}
      />
      {form.formState.errors.answer && (
        <p className="text-sm text-red-500">{form.formState.errors.answer.message}</p>
      )}

      <button
        disabled={saving}
        className="rounded-xl bg-black px-4 py-3 text-white hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-black"
      >
        {saving ? "Guardando…" : "Guardar"}
      </button>
    </form>
  );
}

export default function ManageFAQs() {
  const { items, loading, createItem, removeItem, moveUp, moveDown } = useFAQs();
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const handleCreate = async (values) => {
    setSaving(true);
    try {
      await createItem(values);
      toast.success("FAQ creada");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo crear");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar esta FAQ?")) return;
    setBusyId(id);
    try {
      await removeItem(id);
      toast.success("FAQ eliminada");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo eliminar");
    } finally {
      setBusyId(null);
    }
  };

  const handleMove = async (id, dir) => {
    setBusyId(id);
    try {
      if (dir === "up") await moveUp(id);
      else await moveDown(id);
      toast.success("Orden actualizado");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo reordenar");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminLayout>
      <h1 className="font-serif text-3xl">FAQs</h1>
      <p className="mt-2 text-sm opacity-80">
        Administra preguntas frecuentes y su orden.
      </p>

      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        <FAQForm onCreate={handleCreate} saving={saving} />

        <div className="rounded-2xl border p-6">
          <h2 className="font-serif text-xl">Listado</h2>

          {loading ? (
            <p className="mt-4 opacity-80">Cargando…</p>
          ) : items.length === 0 ? (
            <p className="mt-4 opacity-80">No hay FAQs aún.</p>
          ) : (
            <div className="mt-4 grid gap-3">
              {items.map((f, idx) => (
                <div key={f.id} className="rounded-xl border p-4">
                  <p className="font-medium">{idx + 1}. {f.question}</p>
                  <p className="mt-1 text-sm opacity-80">{f.answer}</p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleMove(f.id, "up")}
                      disabled={busyId === f.id || idx === 0}
                      className="rounded-xl border px-3 py-2 text-xs disabled:opacity-60"
                    >
                      ↑ Subir
                    </button>
                    <button
                      onClick={() => handleMove(f.id, "down")}
                      disabled={busyId === f.id || idx === items.length - 1}
                      className="rounded-xl border px-3 py-2 text-xs disabled:opacity-60"
                    >
                      ↓ Bajar
                    </button>
                    <button
                      onClick={() => handleDelete(f.id)}
                      disabled={busyId === f.id}
                      className="rounded-xl border px-3 py-2 text-xs text-red-600 disabled:opacity-60"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
