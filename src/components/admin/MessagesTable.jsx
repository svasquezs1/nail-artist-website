import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useMessages } from "../../hooks/useMessages";
import { formatDateTime } from "../../lib/formatters";

export default function MessagesTable() {
  const { items, loading, markRead, remove } = useMessages();
  const [selected, setSelected] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const rows = useMemo(() => items || [], [items]);

  const unreadCount = rows.filter((m) => !m.isRead).length;

  const handleToggleRead = async (msg) => {
    setBusyId(msg.id);
    try {
      await markRead(msg.id, !msg.isRead);
      toast.success(!msg.isRead ? "Marcado como leído" : "Marcado como no leído");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo actualizar");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este mensaje?")) return;
    setBusyId(id);
    try {
      await remove(id);
      toast.success("Mensaje eliminado");
      if (selected?.id === id) setSelected(null);
    } catch (e) {
      console.error(e);
      toast.error("No se pudo eliminar");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <p className="opacity-80">Cargando…</p>;

  if (rows.length === 0) return <p className="opacity-80">No hay mensajes aún.</p>;

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      {/* Lista */}
      <div className="rounded-2xl border p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-xl">Mensajes</h2>
          <span className="rounded-full border px-3 py-1 text-xs">
            No leídos: <b>{unreadCount}</b>
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead className="bg-slate-100 text-left dark:bg-slate-900">
              <tr>
                <th className="p-3">Estado</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Email</th>
                <th className="p-3">Teléfono</th>
                <th className="p-3">Fecha</th>
                <th className="p-3 text-right">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((m) => (
                <tr key={m.id} className="border-t">
                  <td className="p-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        m.isRead
                          ? "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                          : "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200"
                      }`}
                    >
                      {m.isRead ? "Leído" : "No leído"}
                    </span>
                  </td>

                  <td className="p-3 font-medium">{m.name}</td>
                  <td className="p-3">{m.email}</td>
                  <td className="p-3">{m.phone}</td>
                  <td className="p-3">{formatDateTime(m.createdAt)}</td>

                  <td className="p-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelected(m)}
                        className="rounded-xl border px-3 py-2 text-xs hover:opacity-80"
                      >
                        Ver
                      </button>

                      <button
                        onClick={() => handleToggleRead(m)}
                        disabled={busyId === m.id}
                        className="rounded-xl border px-3 py-2 text-xs hover:opacity-80 disabled:opacity-60"
                      >
                        {m.isRead ? "No leído" : "Leído"}
                      </button>

                      <button
                        onClick={() => handleDelete(m.id)}
                        disabled={busyId === m.id}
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

      {/* Detalle */}
      <div className="rounded-2xl border p-6">
        <h2 className="font-serif text-xl">Detalle</h2>

        {!selected ? (
          <p className="mt-4 opacity-80">Selecciona un mensaje para ver el contenido.</p>
        ) : (
          <div className="mt-4 grid gap-3 text-sm">
            <div className="rounded-xl border p-4">
              <p className="opacity-70">Nombre</p>
              <p className="font-medium">{selected.name}</p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="opacity-70">Contacto</p>
              <p className="mt-1">
                <b>Email:</b> {selected.email}
              </p>
              <p>
                <b>Tel:</b> {selected.phone}
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="opacity-70">Mensaje</p>
              <p className="mt-2 whitespace-pre-wrap">{selected.message}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
