import AdminLayout from "../../components/layout/AdminLayout";
import SiteConfigForm from "../../components/admin/SiteConfigForm";

export default function Settings() {
  return (
    <AdminLayout>
      <h1 className="font-serif text-3xl">Configuración</h1>
      <p className="mt-2 text-sm opacity-80">
        Edita la información general del sitio (WhatsApp, domicilio, horarios, etc.).
      </p>

      <div className="mt-8">
        <SiteConfigForm />
      </div>
    </AdminLayout>
  );
}
