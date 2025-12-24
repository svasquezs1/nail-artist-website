import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { loginWithGoogle, loginWithEmail } from "../services/auth";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      toast.success("Sesión iniciada");
      // si es admin, va al panel; si no, vuelve al inicio
      navigate(isAdmin ? "/admin" : "/");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo iniciar sesión con Google");
    } finally {
      setLoading(false);
    }
  };

  const handleEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginWithEmail(email, password);
      toast.success("Sesión iniciada");
      navigate(isAdmin ? "/admin" : "/");
    } catch (e2) {
      console.error(e2);
      toast.error("Credenciales incorrectas o usuario no existe");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border p-8 shadow-sm">
        {/* ✅ Volver */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm hover:opacity-80"
        >
          ← Volver al inicio
        </Link>

        <h1 className="font-serif text-3xl">Login</h1>
        <p className="mt-2 text-sm opacity-80">
          Accede al panel si tienes permisos de administrador.
        </p>

        <button
          onClick={handleGoogle}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-black px-4 py-3 text-white hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-black"
        >
          {loading ? "Cargando…" : "Continuar con Google"}
        </button>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span className="text-xs opacity-70">o</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <form onSubmit={handleEmail} className="grid gap-3">
          <input
            className="rounded-xl border px-4 py-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <input
            className="rounded-xl border px-4 py-3"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />

          <button
            disabled={loading}
            className="mt-2 w-full rounded-xl border px-4 py-3 hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Cargando…" : "Ingresar"}
          </button>
        </form>

        <p className="mt-5 text-xs opacity-70">
          Si no eres admin, podrás iniciar sesión pero no tendrás acceso al panel.
        </p>
      </div>
    </div>
  );
}
