import { useEffect, useState } from "react";
import {
  getCollection,
  addDocument,
  updateDocument,
  deleteDocument,
} from "../services/firestore";
import { serverTimestamp } from "firebase/firestore";

export function usePortfolio({ onlyActive = false } = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      // ✅ Público: filtra en Firestore y ordena en el cliente (evita índice)
      if (onlyActive) {
        const data = await getCollection("portfolio", {
          where: ["isActive", "==", true],
        });

        // ordena por "order" si existe
        data.sort((a, b) => (a.order || 0) - (b.order || 0));
        setItems(data);
        return;
      }

      // ✅ Admin: trae todo ordenado desde Firestore
      const data = await getCollection("portfolio", {
        orderBy: ["order", "asc"],
      });

      setItems(data);
    } catch (error) {
      console.error("usePortfolio fetchItems error:", error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const createItem = async (values) => {
    await addDocument("portfolio", {
      ...values,
      duration: values.duration || 60,
      durationUnit: values.durationUnit || "minutos",
      isActive: values.isActive ?? true,
      order: Date.now(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    fetchItems();
  };

  const updateItem = async (id, values) => {
    await updateDocument("portfolio", id, {
      ...values,
      updatedAt: serverTimestamp(),
    });
    fetchItems();
  };

  const deleteItem = async (id) => {
    await deleteDocument("portfolio", id);
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    items,
    loading,
    createItem,
    updateItem,
    deleteItem,
    refetch: fetchItems,
  };
}
