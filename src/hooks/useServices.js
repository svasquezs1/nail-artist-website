import { useEffect, useState } from "react";
import { serverTimestamp } from "firebase/firestore";
import {
  addDocument,
  deleteDocument,
  getCollection,
  updateDocument,
} from "../services/firestore";

export function useServices({ onlyActive = false } = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      if (onlyActive) {
        const data = await getCollection("services", {
          where: ["isActive", "==", true],
        });

        // Orden seguro en cliente
        data.sort((a, b) => (a.order || 0) - (b.order || 0));
        setItems(data);
        return;
      }

      const data = await getCollection("services", {
        orderBy: ["order", "asc"],
      });
      setItems(data);
    } catch (e) {
      console.error("useServices fetch error:", e);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const createItem = async (values) => {
    await addDocument("services", {
      ...values,
      isActive: values.isActive ?? true,
      order: Date.now(),
      createdAt: serverTimestamp(),
    });
    fetchItems();
  };

  const updateItem = async (id, values) => {
    await updateDocument("services", id, {
      ...values,
      updatedAt: serverTimestamp(),
    });
    fetchItems();
  };

  const deleteItem = async (id) => {
    await deleteDocument("services", id);
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { items, loading, createItem, updateItem, deleteItem, refetch: fetchItems };
}
