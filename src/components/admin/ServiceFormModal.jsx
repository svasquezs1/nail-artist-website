import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { serviceSchema } from "../../lib/validators";

export default function ServiceFormModal({ open, initialValues, onClose, onSave }) {
  const form = useForm({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      duration: 0,
      durationUnit: "minutos",
      category: "manicura",
      isActive: true,
    },
  });

  useEffect(() => {
    if (open && initialValues) {
      form.reset({
        name: initialValues.name || "",
        description: initialValues.description || "",
        price: Number(initialValues.price || 0),
        duration: Number(initialValues.duration || 0),
        durationUnit: initialValues.durationUnit || "minutos",
        category: initialValues.category || "manicura",
        isActive: initialValues.isActive ?? true,
      });
    }
  }, [open, initialValues, form]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg dark:bg-slate-950">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl">Editar servicio</h3>
          <button onClick={onClose} className="rounded-xl border px-3 py-2 text-sm">
            Cerrar
          </button>
        </div>

        <form
          onSubmit={form.handleSubmit(onSave)}
          className="mt-5 grid gap-3"
        >
          <input className="rounded-xl border px-4 py-3" placeholder="Nombre" {...form.register("name")} />
          <textarea className="rounded-xl border px-4 py-3" placeholder="Descripción" {...form.register("description")} />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              className="rounded-xl border px-4 py-3"
              placeholder="Precio"
              {...form.register("price", { valueAsNumber: true })}
            />
            <select className="rounded-xl border px-4 py-3" {...form.register("category")}>
              <option value="manicura">Manicura</option>
              <option value="pedicura">Pedicura</option>
              <option value="especial">Especial</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              className="rounded-xl border px-4 py-3"
              placeholder="Duración"
              {...form.register("duration", { valueAsNumber: true })}
            />
            <select className="rounded-xl border px-4 py-3" {...form.register("durationUnit")}>
              <option value="minutos">Minutos</option>
              <option value="horas">Horas</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...form.register("isActive")} />
            Activo
          </label>

          <button className="mt-2 rounded-xl bg-black px-4 py-3 text-white hover:opacity-90 dark:bg-white dark:text-black">
            Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}
