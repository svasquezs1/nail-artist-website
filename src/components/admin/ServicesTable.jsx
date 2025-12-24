import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useServices } from "../../hooks/useServices";
import { formatPriceCOP } from "../../lib/formatters";
import ServiceFormModal from "./ServiceFormModal";

export default function ServicesTable() {
  const { items, loading, deleteItem, updateItem } = useServices();
  const [editing, setEditing] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const rows = useMemo(() => items || [], [items]);

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este servicio?")) return;
    setBusyId(id);
    try {
      await deleteItem(id);
      toast.success("Servicio eliminado");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo eliminar");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggle = async (service) => {
    setBusyId(service.id);
    try {
      await updateItem(service.id, { isActive: !service.isActive });
      toast.success(service.isActive ? "Servicio desactivado" : "Servicio activado");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo actualizar");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <p className="opacity-80">Cargando…</p>;

  if (rows.length === 0) {
    return <p className="opacity-80">No hay servicios aún.</p>;
  }

  return (
    <>
      <div className="rounded-2xl border">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-slate-100 text-left dark:bg-slate-900">
            <tr>
              <th className="p-3">Servicio</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Duración</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-right">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">
                  <p className="font-medium">{s.name}</p>
                  <p className="mt-1 line-clamp-1 text-xs opacity-70">{s.description}</p>
                </td>

                <td className="p-3 capitalize">{s.category}</td>

                <td className="p-3">{formatPriceCOP(s.price)}</td>

                <td className="p-3">
                  {s.duration} {s.durationUnit}
                </td>

                <td className="p-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      s.isActive
                        ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200"
                        : "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {s.isActive ? "Activo" : "Inactivo"}
                  </span>
                </td>

                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setEditing(s)}
                      className="rounded-xl border px-3 py-2 text-xs hover:opacity-80"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => handleToggle(s)}
                      disabled={busyId === s.id}
                      className="rounded-xl border px-3 py-2 text-xs hover:opacity-80 disabled:opacity-60"
                    >
                      {s.isActive ? "Desactivar" : "Activar"}
                    </button>

                    <button
                      onClick={() => handleDelete(s.id)}
                      disabled={busyId === s.id}
                      className="rounded-xl border px-3 py-2 text-xs text-red-600 hover:opacity-80 disabled:opacity-60"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>

      <ServiceFormModal
        open={!!editing}
        initialValues={editing}
        onClose={() => setEditing(null)}
        onSave={async (values) => {
          try {
            await updateItem(editing.id, values);
            toast.success("Servicio actualizado");
            setEditing(null);
          } catch (e) {
            console.error(e);
            toast.error("No se pudo actualizar");
          }
        }}
      />
    </>
  );
}
