"use client";

import { db } from "./firebase";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

const DAILY_LIMIT = 5;

// Get today's date key (YYYY-MM-DD)
const getTodayKey = () => {
  return new Date().toISOString().split("T")[0];
};

export const checkAndIncrementUsage = async (userId: string) => {
  const today = getTodayKey();
  const ref = doc(db, "usage", `${userId}_${today}`);

  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      count: 1,
      date: today,
      createdAt: serverTimestamp(),
    });
    return { allowed: true, remaining: DAILY_LIMIT - 1 };
  }

  const data = snap.data();

  if (data.count >= DAILY_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  await updateDoc(ref, {
    count: data.count + 1,
  });

  return {
    allowed: true,
    remaining: DAILY_LIMIT - (data.count + 1),
  };
};
