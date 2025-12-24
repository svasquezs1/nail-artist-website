import { Link, useLocation } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../services/auth";

export default function AdminLayout({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    // No hacemos navigate aquí para evitar doble render;
    // ProtectedRoute te sacará del admin si ya no eres admin/logueado.
  };

  const crumbs = location.pathname
    .replace("/admin", "Admin")
    .split("/")
    .filter(Boolean)
    .map((x) => x.charAt(0).toUpperCase() + x.slice(1));

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <AdminSidebar />

          <div className="rounded-2xl border shadow-sm">
            {/* Topbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
              <div>
                <p className="text-xs opacity-70">Panel de administración</p>
                <p className="font-serif text-lg">Bienvenida{user?.displayName ? `, ${user.displayName}` : ""}</p>
                <div className="mt-1 text-xs opacity-70">
                  {crumbs.join(" / ")}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* ✅ Volver al inicio sin cerrar sesión */}
                <Link
                  to="/"
                  className="rounded-xl border px-4 py-2 text-sm hover:opacity-80"
                  title="Volver al inicio"
                >
                  ← Inicio
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-black px-4 py-2 text-sm text-white hover:opacity-90 dark:bg-white dark:text-black"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>

            {/* Contenido */}
            <main className="p-5">{children}</main>
          </div>
        </div>
      </div>
    </div>
  );
}
