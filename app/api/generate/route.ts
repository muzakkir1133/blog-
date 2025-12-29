import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { db } from "@/lib/firebase";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

function today() {
  return new Date().toISOString().split("T")[0];
}

export async function POST(req: Request) {
  try {
    const { topic, userId, wordCount = 1000 } = await req.json();

    if (!topic || !userId) {
      return NextResponse.json(
        { error: "Missing topic or user" },
        { status: 400 }
      );
    }

    /* ---------- Usage check ---------- */
    const usageRef = doc(db, "usage", userId);
    const usageSnap = await getDoc(usageRef);

    let count = 0;
    if (usageSnap.exists() && usageSnap.data().date === today()) {
      count = usageSnap.data().count;
    }

    if (count >= 5) {
      return NextResponse.json(
        { error: "Daily limit reached" },
        { status: 403 }
      );
    }

    /* ---------- Word → token mapping ---------- */
    const maxTokens =
      wordCount === 500 ? 700 :
      wordCount === 1500 ? 2100 :
      1400; // default 1000 words

    /* ---------- Groq generation ---------- */
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a professional SEO content writer. Write long, structured blogs with headings and subheadings.",
        },
        {
          role: "user",
          content: `
Write a detailed, SEO-optimized blog of approximately ${wordCount} words on the topic:
"${topic}"

Include:
- Title
- Introduction
- Clear headings and subheadings
- Conclusion
`,
        },
      ],
      temperature: 0.7,
      max_tokens: maxTokens,
    });

    const content =
      completion.choices[0]?.message?.content ||
      "No content generated";

    /* ---------- Save blog ---------- */
    await addDoc(collection(db, "blogs"), {
      userId,
      topic,
      content,
      wordCount,
      createdAt: serverTimestamp(),
    });

    /* ---------- Update usage ---------- */
    if (usageSnap.exists() && usageSnap.data().date === today()) {
      await updateDoc(usageRef, { count: count + 1 });
    } else {
      await setDoc(usageRef, {
        count: 1,
        date: today(),
      });
    }

    return NextResponse.json({
      content,
      remaining: 4 - count,
    });
  } catch (error) {
    console.error("Groq API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate blog" },
      { status: 500 }
    );
  }
}
