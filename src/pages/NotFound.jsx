import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md rounded-2xl border p-8 text-center shadow-sm">
        <h1 className="font-serif text-3xl">404</h1>
        <p className="mt-2 opacity-80">
          No encontramos esta página. Puede que la ruta esté mal escrita.
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl bg-black px-5 py-3 text-white hover:opacity-90 dark:bg-white dark:text-black"
          >
            Ir al inicio
          </Link>
          <Link
            to="/login"
            className="rounded-xl border px-5 py-3 hover:opacity-90"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
