import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import type { Order } from "../types/order";
import { getDb, getStorageBucket } from "./firebase";

const LOCAL_KEY = "essenza-orders";

function localId(): string {
  return `local-${Date.now().toString(36)}`;
}

export async function uploadZelleProof(orderId: string, file: File): Promise<string> {
  const storage = getStorageBucket();
  if (!storage) {
    return URL.createObjectURL(file);
  }
  const path = `zelle-proofs/${orderId}/${file.name}`;
  const fileRef = ref(storage, path);
  await uploadBytes(fileRef, file);
  return getDownloadURL(fileRef);
}

export async function createOrder(order: Omit<Order, "id" | "createdAt">): Promise<string> {
  const db = getDb();
  if (db) {
    const docRef = await addDoc(collection(db, "orders"), {
      ...order,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  }

  const id = localId();
  const record: Order = {
    ...order,
    id,
    createdAt: new Date().toISOString(),
  };
  const existing = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]") as Order[];
  localStorage.setItem(LOCAL_KEY, JSON.stringify([record, ...existing]));
  return id;
}
