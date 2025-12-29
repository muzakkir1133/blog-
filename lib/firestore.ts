"use client";

import { db } from "./firebase";
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

// Save a blog
export const saveBlog = async (
  userId: string,
  keywords: string,
  content: string
) => {
  await addDoc(collection(db, "blogs"), {
    userId,
    keywords,
    content,
    createdAt: serverTimestamp(),
  });
};

// Fetch blogs for a user
export const getUserBlogs = async (userId: string) => {
  const q = query(
    collection(db, "blogs"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};
