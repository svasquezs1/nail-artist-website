import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useSiteConfig } from "../../hooks/useSiteConfig";
import { useTheme } from "../../hooks/useTheme";

const desktopLink = "text-sm hover:opacity-80";
const mobileLink = "rounded-xl border px-4 py-3 text-sm hover:opacity-80";

export default function Navbar() {
  const { user, isAdmin } = useAuth();
  const { config } = useSiteConfig();
  const { theme, toggleTheme } = useTheme();

  const location = useLocation();
  const [open, setOpen] = useState(false);

  const businessName = config?.businessName || "Belleza en tus Manos";
  const isDark = theme === "dark";

  const closeMenu = () => setOpen(false);

  // Cierra menú al cambiar de ruta
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Cerrar con ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Bloquear scroll cuando el menú esté abierto
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const NavLinks = ({ mobile = false }) => (
    <div className={mobile ? "grid gap-2" : "hidden md:flex items-center gap-5"}>
      <a href="#servicios" className={mobile ? mobileLink : desktopLink} onClick={mobile ? closeMenu : undefined}>
        Servicios
      </a>
      <a href="#portfolio" className={mobile ? mobileLink : desktopLink} onClick={mobile ? closeMenu : undefined}>
        Portfolio
      </a>
      <a href="#about" className={mobile ? mobileLink : desktopLink} onClick={mobile ? closeMenu : undefined}>
        Sobre mí
      </a>
      <a href="#contacto" className={mobile ? mobileLink : desktopLink} onClick={mobile ? closeMenu : undefined}>
        Contacto
      </a>

      {isAdmin ? (
        <Link to="/admin" className={mobile ? mobileLink : desktopLink} onClick={mobile ? closeMenu : undefined}>
          Admin
        </Link>
      ) : (
        <Link to="/login" className={mobile ? mobileLink : desktopLink} onClick={mobile ? closeMenu : undefined}>
          Login
        </Link>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-soft)] bg-white/70 backdrop-blur dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="font-serif text-lg md:text-xl max-w-[190px] truncate"
          onClick={() => setOpen(false)}
        >
          {businessName}
        </Link>

        <nav className="flex items-center gap-3">
          {/* Desktop links */}
          <NavLinks />

          {/* Toggle dark mode (desktop) */}
          <button
            type="button"
            onClick={toggleTheme}
            className="hidden md:inline-flex rounded-xl border px-3 py-2 text-sm hover:opacity-80"
            aria-label="Cambiar tema"
            title="Cambiar tema"
          >
            {isDark ? "☀️" : "🌙"}
          </button>

          {/* Menú móvil */}
          <button
            type="button"
            className="md:hidden rounded-xl border px-3 py-2 text-sm"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Abrir menú"
          >
            {open ? "✕" : "☰"}
          </button>
        </nav>
      </div>

      {/* Mobile overlay + panel */}
      {open && (
        <div className="md:hidden fixed inset-0 z-[60]">
          {/* Overlay (tocar fuera cierra) */}
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Cerrar menú"
            onClick={closeMenu}
          />

          {/* Panel */}
          <div
            className="absolute left-0 right-0 top-[57px] border-t bg-white dark:bg-slate-950"
            role="dialog"
            aria-modal="true"
          >
            <div className="mx-auto max-w-6xl px-4 py-4 grid gap-3">
              {/* Links */}
              <NavLinks mobile />

              {/* Toggle dark mode (dentro del menú ☰) */}
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  // no cierro el menú para que el usuario vea el cambio
                }}
                className="w-full rounded-xl border px-4 py-3 text-sm hover:opacity-80"
              >
                {isDark ? "☀️ Cambiar a claro" : "🌙 Cambiar a oscuro"}
              </button>

              {/* Info sesión */}
              <div className="rounded-xl border p-3 text-xs opacity-80">
                {user ? <span>Sesión activa: {user.email}</span> : <span>No has iniciado sesión</span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
