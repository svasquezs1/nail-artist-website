import { useEffect, useMemo, useState } from "react";
import { serverTimestamp } from "firebase/firestore";
import { addDocument, deleteDocument, getCollection, updateDocument } from "../services/firestore";

export function useFAQs({ publicMode = false } = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      // FAQ es público según reglas, así que no necesitamos where por permisos
      const data = await getCollection("faqs", {
        orderBy: ["order", "asc"],
      });

      // fallback si no hay order
      data.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      setItems(data);
    } catch (e) {
      console.error("useFAQs fetch error:", e);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const createItem = async (values) => {
    const nextOrder = Date.now();
    await addDocument("faqs", {
      ...values,
      order: nextOrder,
      createdAt: serverTimestamp(),
    });
    fetchItems();
  };

  const removeItem = async (id) => {
    await deleteDocument("faqs", id);
    fetchItems();
  };

  // ✅ Reordenar: swap de "order" con el item anterior/siguiente
  const moveItem = async (id, direction) => {
    const index = items.findIndex((x) => x.id === id);
    if (index === -1) return;

    const swapWith = direction === "up" ? index - 1 : index + 1;
    if (swapWith < 0 || swapWith >= items.length) return;

    const a = items[index];
    const b = items[swapWith];

    try {
      await Promise.all([
        updateDocument("faqs", a.id, { order: b.order ?? 0, updatedAt: serverTimestamp() }),
        updateDocument("faqs", b.id, { order: a.order ?? 0, updatedAt: serverTimestamp() }),
      ]);
      fetchItems();
    } catch (e) {
      console.error("moveItem error:", e);
      throw e;
    }
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const publicItems = useMemo(() => items, [items]);

  return {
    items: publicMode ? publicItems : items,
    loading,
    createItem,
    removeItem,
    moveUp: (id) => moveItem(id, "up"),
    moveDown: (id) => moveItem(id, "down"),
    refetch: fetchItems,
  };
}
