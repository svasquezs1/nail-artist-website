import { useEffect, useState } from "react";
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";

const DEFAULT_CONFIG = {
  businessName: "Belleza en tus Manos",
  slogan: "El arte de embellecer tus uñas con estilo y profesionalismo",
  yearsExperience: 8,
  whatsappNumber: "+573001234567",
  aboutMe:
    "Soy María González, manicurista profesional certificada con más de 8 años de experiencia. Mi pasión es crear diseños únicos que reflejen la personalidad de cada cliente. Especializada en uñas acrílicas, semipermanentes y nail art personalizado. Trabajo con productos de la más alta calidad y me actualizo constantemente en las últimas tendencias de la industria.",
  profilePhotoUrl:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  heroPhotoUrl:
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
  deliveryCost: 10000,
  freeDeliveryThreshold: 80000,
  address: "Medellín, Colombia",
  schedules: "Lun–Sáb 9:00am – 6:00pm",
  email: "contacto@bellezaentusmanos.com",
  phone: "+57 300 123 4567",
};

export function useSiteConfig() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchConfig = async () => {
    setLoading(true);
    try {
      const ref = doc(db, "siteConfig", "general");
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        // ✅ Seed inicial para que el sitio funcione sin configuración manual
        await setDoc(ref, {
          ...DEFAULT_CONFIG,
          updatedAt: serverTimestamp(),
        });
        setConfig(DEFAULT_CONFIG);
      } else {
        setConfig(snap.data());
      }
    } catch (e) {
      console.error("useSiteConfig fetch error:", e);
      // fallback para que la web no se rompa
      setConfig(DEFAULT_CONFIG);
    } finally {
      setLoading(false);
    }
  };

  const updateConfig = async (values) => {
    const ref = doc(db, "siteConfig", "general");
    await updateDoc(ref, {
      ...values,
      updatedAt: serverTimestamp(),
    });
    await fetchConfig();
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  return { config, loading, updateConfig, refetch: fetchConfig };
}
