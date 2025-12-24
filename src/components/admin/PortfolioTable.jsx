import { usePortfolio } from "../../hooks/usePortfolio";

export default function PortfolioTable() {
  const { items, loading, deleteItem } = usePortfolio();

  if (loading) return <p>Cargando...</p>;

  return (
    <table className="w-full border text-sm">
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-800">
          <th className="p-2">Título</th>
          <th className="p-2">Técnica</th>
          <th className="p-2">Estilo</th>
          <th className="p-2">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="border-t">
            <td className="p-2">{item.title}</td>
            <td className="p-2">{item.technique}</td>
            <td className="p-2">{item.style}</td>
            <td className="p-2">
              <button
                onClick={() => deleteItem(item.id)}
                className="text-red-500"
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
