"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth, db } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
} from "firebase/firestore";

type Blog = {
  id: string;
  topic: string;
  content: string;
  wordCount: number;
};

const DAILY_LIMIT = 5;

export default function Dashboard() {
  const [topic, setTopic] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState(DAILY_LIMIT);
  const [error, setError] = useState("");
  const [wordCount, setWordCount] = useState(1000);
  const [copied, setCopied] = useState(false);

  // 🔐 TEMP: Free plan (later replace with Firestore subscription)
  const isProUser = false;

  // 🔹 Show upgrade suggestion conditionally
  const showUpgradeBox = !isProUser && remaining <= 2;

  /* Load blogs */
  useEffect(() => {
    const loadBlogs = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, "blogs"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      const snap = await getDocs(q);
      setBlogs(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Blog, "id">),
        }))
      );
    };

    loadBlogs();
  }, []);

  /* Generate blog */
  const generateBlog = async () => {
    const user = auth.currentUser;
    if (!user || !topic || remaining === 0) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          userId: user.uid,
          wordCount,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      const newBlog: Blog = {
        id: Date.now().toString(),
        topic,
        content: data.content,
        wordCount,
      };

      setBlogs((prev) => [newBlog, ...prev]);
      setSelectedBlog(newBlog);
      setRemaining(data.remaining);
      setTopic("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* Copy */
  const copyBlog = async () => {
    if (!selectedBlog) return;
    await navigator.clipboard.writeText(selectedBlog.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* Download */
  const downloadBlog = () => {
    if (!selectedBlog) return;
    const blob = new Blob([selectedBlog.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedBlog.topic.replace(/\s+/g, "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          AI Blog Generator
        </h1>
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Home
        </Link>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="bg-white rounded-2xl shadow p-5">
          <h2 className="font-semibold mb-4">Blog History</h2>

          {blogs.length === 0 ? (
            <p className="text-sm text-gray-400">
              No blogs created yet
            </p>
          ) : (
            <ul className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
              {blogs.map((blog) => (
                <li
                  key={blog.id}
                  onClick={() => setSelectedBlog(blog)}
                  className={`p-3 rounded-lg cursor-pointer transition ${
                    selectedBlog?.id === blog.id
                      ? "bg-blue-50 border border-blue-200"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <p className="text-sm font-medium truncate">
                    {blog.topic}
                  </p>
                  <p className="text-xs text-gray-500">
                    {blog.wordCount} words
                  </p>
                </li>
              ))}
            </ul>
          )}
        </aside>

        {/* Main */}
        <main className="lg:col-span-3 space-y-8">
          {/* 🔔 Subscription Suggestion Box */}
          {showUpgradeBox && (
            <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h3 className="text-base font-semibold text-indigo-900">
                🚀 Upgrade to Pro
              </h3>
              <p className="mt-1 text-sm text-indigo-800">
                {remaining === 0
                  ? "You’ve reached your daily limit."
                  : "You’re running low on blog credits."}
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-indigo-800 space-y-1">
                <li>Unlimited blog generation</li>
                <li>Long-form AI blogs</li>
                <li>Priority processing</li>
              </ul>
              <Link
                href="/pricing"
                className="inline-block mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                View Plans
              </Link>
            </section>
          )}

          {/* Generator */}
          <section className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Generate New Blog
            </h2>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter blog topic"
                className="border rounded-lg px-4 py-2 md:col-span-2"
              />

              <select
                value={wordCount}
                onChange={(e) =>
                  setWordCount(Number(e.target.value))
                }
                className="border rounded-lg px-4 py-2"
              >
                <option value={500}>500 words</option>
                <option value={1000}>1000 words</option>
                <option value={1500}>1500 words</option>
              </select>
            </div>

            <button
              onClick={generateBlog}
              disabled={loading || remaining === 0}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400"
            >
              {remaining === 0
                ? "Daily Limit Reached"
                : loading
                ? "Generating..."
                : "Generate Blog"}
            </button>

            <p className="mt-3 text-sm text-gray-500">
              {remaining} blogs remaining today
            </p>

            {error && (
              <p className="text-red-600 mt-3 text-sm">
                {error}
              </p>
            )}
          </section>

          {/* Output */}
          <section className="bg-white rounded-2xl shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Blog Preview</h2>

              {selectedBlog && (
                <div className="flex gap-2">
                  <button
                    onClick={copyBlog}
                    className="text-sm border px-3 py-1.5 rounded hover:bg-gray-100"
                  >
                    {copied ? "Copied ✔" : "Copy"}
                  </button>

                  <button
                    onClick={downloadBlog}
                    className="text-sm bg-black text-white px-3 py-1.5 rounded hover:bg-gray-800"
                  >
                    Download
                  </button>
                </div>
              )}
            </div>

            {selectedBlog ? (
              <article className="prose max-w-none whitespace-pre-wrap">
                {selectedBlog.content}
              </article>
            ) : (
              <p className="text-gray-400">
                Select a blog from history or generate a new one
              </p>
            )}
          </section>
          {/* Subscription Plans */}
{/* Subscription Plans */}
<section className="bg-white rounded-2xl shadow p-6">
  <h2 className="text-xl font-semibold mb-4">
    Subscription Plans
  </h2>

  <div className="grid gap-6 md:grid-cols-3">

  <div className="border rounded-xl p-4 cursor-pointer transition-all duration-300 hover:bg-gray-50 hover:shadow-md hover:-translate-y-0.5">
  <h3 className="font-semibold">Free</h3>
  <p className="text-2xl font-bold">₹0</p>
  <p className="text-sm text-gray-500">
    5 blogs/day
  </p>
</div>


    <div className="border-2 border-indigo-600 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg hover:-translate-y-1">
  <h3 className="font-semibold text-indigo-600">
    Pro
  </h3>
  <p className="text-2xl font-bold">₹499</p>
  <p className="text-sm text-gray-500">
    50 blogs/day
  </p>
</div>


    <div className="border rounded-xl p-4 cursor-pointer transition-all duration-300 hover:bg-black hover:text-white hover:shadow-lg group">
  <h3 className="font-semibold group-hover:text-white">
    Unlimited
  </h3>
  <p className="text-2xl font-bold group-hover:text-white">
    ₹999
  </p>
  <p className="text-sm text-gray-500 group-hover:text-gray-300">
    Unlimited blogs
  </p>
</div>

  </div>
</section>

        </main>
      </div>
    </div>
  );
}

