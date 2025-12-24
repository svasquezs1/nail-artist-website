import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  limit,
} from "firebase/firestore";
import { db } from "./firebase";

export async function getCollection(path, options = {}) {
  try {
    const colRef = collection(db, path);

    const qParts = [];
    if (options.where) qParts.push(where(...options.where));
    if (options.orderBy) qParts.push(orderBy(...options.orderBy));
    if (options.limit) qParts.push(limit(options.limit));

    const q = qParts.length ? query(colRef, ...qParts) : colRef;

    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    console.error("getCollection error:", error);
    throw error;
  }
}

export async function getDocument(path, id) {
  try {
    const ref = doc(db, path, id);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  } catch (error) {
    console.error("getDocument error:", error);
    throw error;
  }
}

export async function addDocument(path, data) {
  try {
    const colRef = collection(db, path);
    const res = await addDoc(colRef, data);
    return res.id;
  } catch (error) {
    console.error("addDocument error:", error);
    throw error;
  }
}

export async function updateDocument(path, id, data) {
  try {
    const ref = doc(db, path, id);
    await updateDoc(ref, data);
  } catch (error) {
    console.error("updateDocument error:", error);
    throw error;
  }
}

export async function deleteDocument(path, id) {
  try {
    const ref = doc(db, path, id);
    await deleteDoc(ref);
  } catch (error) {
    console.error("deleteDocument error:", error);
    throw error;
  }
}
