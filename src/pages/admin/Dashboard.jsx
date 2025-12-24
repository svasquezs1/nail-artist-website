import AdminLayout from "../../components/layout/AdminLayout";

export default function Dashboard() {
  return (
    <AdminLayout>
      <h1 className="font-serif text-3xl">Dashboard</h1>
      <p className="mt-2 opacity-80">
        Desde aquí podrás gestionar todo el contenido del sitio.
      </p>
    </AdminLayout>
  );
}
