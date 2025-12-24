import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { useSiteConfig } from "../../hooks/useSiteConfig";

export default function SiteConfigForm() {
  const { config, loading, updateConfig } = useSiteConfig();
  const [saving, setSaving] = useState(false);

  const form = useForm({
    defaultValues: {
      businessName: "",
      slogan: "",
      yearsExperience: 0,
      whatsappNumber: "",
      aboutMe: "",
      deliveryCost: 0,
      freeDeliveryThreshold: 0,
      schedules: "",
      address: "",
      email: "",
      phone: "",
      heroPhotoUrl: "",
      profilePhotoUrl: "",
    },
  });

  useEffect(() => {
    if (config) {
      form.reset({
        businessName: config.businessName || "",
        slogan: config.slogan || "",
        yearsExperience: Number(config.yearsExperience || 0),
        whatsappNumber: config.whatsappNumber || "",
        aboutMe: config.aboutMe || "",
        deliveryCost: Number(config.deliveryCost || 0),
        freeDeliveryThreshold: Number(config.freeDeliveryThreshold || 0),
        schedules: config.schedules || "",
        address: config.address || "",
        email: config.email || "",
        phone: config.phone || "",
        heroPhotoUrl: config.heroPhotoUrl || "",
        profilePhotoUrl: config.profilePhotoUrl || "",
      });
    }
  }, [config, form]);

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      await updateConfig({
        ...values,
        yearsExperience: Number(values.yearsExperience || 0),
        deliveryCost: Number(values.deliveryCost || 0),
        freeDeliveryThreshold: Number(values.freeDeliveryThreshold || 0),
      });
      toast.success("Configuración guardada");
    } catch (e) {
      console.error(e);
      toast.error("No se pudo guardar la configuración");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="opacity-80">Cargando configuración…</p>;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-8">
      {/* Bloque: General */}
      <section className="rounded-2xl border p-6">
        <h2 className="font-serif text-xl">General</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-sm">Nombre del negocio</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("businessName")} />
          </div>

          <div className="grid gap-1">
            <label className="text-sm">Eslogan</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("slogan")} />
          </div>

          <div className="grid gap-1">
            <label className="text-sm">Años de experiencia</label>
            <input
              type="number"
              className="rounded-xl border px-4 py-3"
              {...form.register("yearsExperience", { valueAsNumber: true })}
            />
          </div>

          <div className="grid gap-1">
            <label className="text-sm">WhatsApp</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("whatsappNumber")} />
          </div>
        </div>

        <div className="mt-4 grid gap-1">
          <label className="text-sm">Sobre mí</label>
          <textarea className="min-h-[140px] rounded-xl border px-4 py-3" {...form.register("aboutMe")} />
        </div>
      </section>

      {/* Bloque: Domicilio */}
      <section className="rounded-2xl border p-6">
        <h2 className="font-serif text-xl">Domicilio</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-sm">Costo domicilio</label>
            <input
              type="number"
              className="rounded-xl border px-4 py-3"
              {...form.register("deliveryCost", { valueAsNumber: true })}
            />
          </div>

          <div className="grid gap-1">
            <label className="text-sm">Umbral domicilio gratis</label>
            <input
              type="number"
              className="rounded-xl border px-4 py-3"
              {...form.register("freeDeliveryThreshold", { valueAsNumber: true })}
            />
          </div>
        </div>
      </section>

      {/* Bloque: Contacto */}
      <section className="rounded-2xl border p-6">
        <h2 className="font-serif text-xl">Contacto</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-sm">Email</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("email")} />
          </div>

          <div className="grid gap-1">
            <label className="text-sm">Teléfono</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("phone")} />
          </div>

          <div className="grid gap-1 md:col-span-2">
            <label className="text-sm">Dirección</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("address")} />
          </div>

          <div className="grid gap-1 md:col-span-2">
            <label className="text-sm">Horarios</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("schedules")} />
          </div>
        </div>
      </section>

      {/* Bloque: Imágenes */}
      <section className="rounded-2xl border p-6">
        <h2 className="font-serif text-xl">Imágenes</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-sm">Foto Hero (URL)</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("heroPhotoUrl")} />
          </div>

          <div className="grid gap-1">
            <label className="text-sm">Foto Perfil (URL)</label>
            <input className="rounded-xl border px-4 py-3" {...form.register("profilePhotoUrl")} />
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border">
            <img
              src={form.watch("heroPhotoUrl") || ""}
              alt="Preview hero"
              className="h-56 w-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
          <div className="overflow-hidden rounded-2xl border">
            <img
              src={form.watch("profilePhotoUrl") || ""}
              alt="Preview perfil"
              className="h-56 w-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        </div>
      </section>

      <button
        disabled={saving}
        className="rounded-xl bg-black px-5 py-3 text-white hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-black"
      >
        {saving ? "Guardando…" : "Guardar cambios"}
      </button>
    </form>
  );
}
