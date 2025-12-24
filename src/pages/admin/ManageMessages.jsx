import AdminLayout from "../../components/layout/AdminLayout";
import MessagesTable from "../../components/admin/MessagesTable";

export default function ManageMessages() {
  return (
    <AdminLayout>
      <h1 className="font-serif text-3xl">Mensajes</h1>
      <p className="mt-2 text-sm opacity-80">
        Mensajes recibidos desde el formulario público.
      </p>

      <div className="mt-8">
        <MessagesTable />
      </div>
    </AdminLayout>
  );
}
