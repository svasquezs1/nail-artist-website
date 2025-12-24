import { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { useServices } from "../../hooks/useServices";
import { toast } from "sonner";
import { serviceSchema } from "../../lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ServicesTable from "../../components/admin/ServicesTable";


function ServiceForm({ onSubmit, loading }) {
  const form = useForm({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 25000,
      duration: 45,
      durationUnit: "minutos",
      category: "manicura",
      isActive: true,
    },
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-3 rounded-2xl border p-6">
      <h2 className="font-serif text-xl">Agregar servicio</h2>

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

      <button
        disabled={loading}
        className="rounded-xl bg-black px-4 py-3 text-white hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-black"
      >
        {loading ? "Guardando…" : "Guardar"}
      </button>
    </form>
  );
}

export default function ManageServices() {
  const { items, loading, createItem, deleteItem } = useServices();
  const [saving, setSaving] = useState(false);

  const handleCreate = async (values) => {
    setSaving(true);
    try {
      await createItem(values);
      toast.success("Servicio creado");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo crear el servicio");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <h1 className="font-serif text-3xl">Servicios</h1>
      <p className="mt-2 text-sm opacity-80">Gestiona los servicios y precios.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <ServiceForm onSubmit={handleCreate} loading={saving} />

        <div className="rounded-2xl border p-6">
          <h2 className="font-serif text-xl">Listado</h2>
          <div className="mt-4">
            <ServicesTable />
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
