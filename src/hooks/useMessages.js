import { useEffect, useState } from "react";
import { serverTimestamp } from "firebase/firestore";
import { getCollection, updateDocument, deleteDocument } from "../services/firestore";

export function useMessages() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      // Admin puede leer todo según reglas
      const data = await getCollection("contactMessages");
      // Ordena por createdAt (si existe), si no por fallback
      data.sort((a, b) => {
        const at = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0;
        const bt = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0;
        return bt - at;
      });
      setItems(data);
    } catch (e) {
      console.error("useMessages fetch error:", e);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id, isRead) => {
    await updateDocument("contactMessages", id, {
      isRead,
      updatedAt: serverTimestamp(),
    });
    fetchItems();
  };

  const remove = async (id) => {
    await deleteDocument("contactMessages", id);
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return { items, loading, markRead, remove, refetch: fetchItems };
}
