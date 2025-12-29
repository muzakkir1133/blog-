export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* NAVBAR */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">
            AI Blog Generator
          </h1>

          <div className="flex items-center gap-6">
            <a
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-black transition"
            >
              Login
            </a>
            <a
              href="/register"
              className="px-4 py-2 text-sm font-medium bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid gap-16 md:grid-cols-2 items-center">
        <div>
          <h2 className="text-5xl font-bold leading-tight tracking-tight mb-6">
            Generate SEO-Optimized Blogs
            <span className="block text-gray-400">
              in seconds using AI
            </span>
          </h2>

          <p className="text-lg text-gray-600 mb-10 max-w-xl">
            Create professional, high-quality blog content instantly.
            Built for content creators, marketers, and developers.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/register"
              className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Start Generating
            </a>
            <a
              href="/login"
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              Login
            </a>
          </div>
        </div>

        <div className="bg-gray-50 border rounded-2xl p-8 shadow-sm">
          <p className="text-sm font-semibold text-gray-500 mb-4">
            Example Output
          </p>

          <div className="space-y-3 text-sm text-gray-700">
            <p className="font-semibold text-gray-900">
              SEO Title: The Future of AI in Healthcare
            </p>
            <p>
              Meta Description: Discover how artificial intelligence
              is transforming patient care and medical innovation.
            </p>
            <p className="italic text-gray-600">
              “AI is reshaping healthcare through faster diagnostics,
              personalized treatment, and improved outcomes…”
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-16">
            Why Choose This Platform?
          </h3>

          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                title: "AI-Powered Writing",
                desc: "Generate human-like, SEO-friendly blog content using advanced AI models.",
              },
              {
                title: "SaaS Usage Limits",
                desc: "Daily usage limits ensure fair and scalable access for all users.",
              },
              {
                title: "Secure & Reliable",
                desc: "Authentication and data storage powered by Firebase.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border rounded-xl p-8 text-center hover:shadow-md transition"
              >
                <h4 className="font-semibold text-lg mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h3 className="text-3xl font-bold mb-4">
          Ready to Create Content Faster?
        </h3>
        <p className="text-gray-600 mb-8">
          Sign up and start generating blogs instantly.
        </p>

        <a
          href="/register"
          className="inline-block px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition"
        >
          Get Started for Free
        </a>
      </section>

      {/* ✅ SUBSCRIPTION PLANS (NOW INSIDE MAIN) */}
      <section className="mt-24 bg-white py-16 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-center text-gray-600">
            Start free. Upgrade only when you need more power.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* Free */}
            <div className="rounded-2xl border p-6 shadow-sm cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-gray-50 hover:border-gray-400">
  <h3 className="text-lg font-semibold">Free</h3>
  <p className="mt-2 text-3xl font-bold">₹0</p>
  <p className="text-sm text-gray-500">per month</p>
  <ul className="mt-4 space-y-2 text-sm text-gray-700">
    <li>✔ 5 blogs per day</li>
    <li>✔ Up to 1000 words</li>
    <li>✔ Basic AI model</li>
  </ul>
</div>

            {/* Pro */}
            <div className="rounded-2xl border-2 border-indigo-600 p-6 shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-indigo-50">
  <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs text-white">
    Most Popular
  </span>
  <h3 className="mt-3 text-lg font-semibold">Pro</h3>
  <p className="mt-2 text-3xl font-bold">₹499</p>
  <p className="text-sm text-gray-500">per month</p>
  <ul className="mt-4 space-y-2 text-sm text-gray-700">
    <li>✔ 50 blogs per day</li>
    <li>✔ Up to 2000 words</li>
    <li>✔ Faster AI responses</li>
  </ul>
</div>


            {/* Unlimited */}
            <div className="rounded-2xl border p-6 shadow-sm cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-black hover:text-white group">
  <h3 className="text-lg font-semibold group-hover:text-white">
    Unlimited
  </h3>
  <p className="mt-2 text-3xl font-bold group-hover:text-white">
    ₹999
  </p>
  <p className="text-sm text-gray-500 group-hover:text-gray-300">
    per month
  </p>
  <ul className="mt-4 space-y-2 text-sm group-hover:text-gray-200">
    <li>✔ Unlimited blogs</li>
    <li>✔ Long-form content</li>
    <li>✔ Priority AI processing</li>
  </ul>
</div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} AI Blog Generator. All rights reserved.
      </footer>
    </main>
  );
}
