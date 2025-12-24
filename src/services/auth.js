import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

const provider = new GoogleAuthProvider();

async function ensureUserDoc(user) {
  const ref = doc(db, "users", user.uid);

  // Si ya existe, NO sobrescribimos role
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      email: user.email || "",
      displayName: user.displayName || "",
      photoURL: user.photoURL || "",
      role: "user",
      createdAt: serverTimestamp(),
    });
  } else {
    // Solo actualiza datos de perfil, sin tocar role
    await setDoc(
      ref,
      {
        email: user.email || "",
        displayName: user.displayName || "",
        photoURL: user.photoURL || "",
      },
      { merge: true }
    );
  }
}

export async function loginWithGoogle() {
  try {
    const res = await signInWithPopup(auth, provider);
    await ensureUserDoc(res.user);
    return res.user;
  } catch (error) {
    console.error("loginWithGoogle error:", error);
    throw error;
  }
}

export async function loginWithEmail(email, password) {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    await ensureUserDoc(res.user);
    return res.user;
  } catch (error) {
    console.error("loginWithEmail error:", error);
    throw error;
  }
}

export async function signUpWithEmail(email, password) {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    await ensureUserDoc(res.user);
    return res.user;
  } catch (error) {
    console.error("signUpWithEmail error:", error);
    throw error;
  }
}

export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function logout() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("logout error:", error);
    throw error;
  }
}
