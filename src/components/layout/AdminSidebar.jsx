import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside className="w-64 border-r p-4">
      <h2 className="font-serif text-lg">Admin</h2>

      <nav className="mt-6 grid gap-2 text-sm">
        <Link to="/admin" className="hover:underline">Dashboard</Link>
        <Link to="/admin/portfolio" className="hover:underline">Portfolio</Link>
        <Link to="/admin/services" className="hover:underline">Servicios</Link>
        <Link to="/admin/faqs" className="hover:underline">FAQs</Link>
        <Link to="/admin/messages" className="hover:underline">Mensajes</Link>
        <Link to="/admin/settings" className="hover:underline">Configuración</Link>
        <Link to="/" className="hover:underline">Ver sitio</Link>
      </nav>
    </aside>
  );
}
