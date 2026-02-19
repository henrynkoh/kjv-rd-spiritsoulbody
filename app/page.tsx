"use client";

import { categories } from "@/lib/verses";
import { useEffect, useState } from "react";

const GITHUB_URL = "https://github.com/henrynkoh/kjv-rd-spiritsoulbody";

const navSections = [
  { id: "hero", label: "Home" },
  { id: "features", label: "Features" },
  { id: "verses", label: "Verses by category" },
  ...categories.map((c) => ({ id: c.id, label: c.title })),
  { id: "footer", label: "About" },
];

export default function Home() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId(e.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-amber-50/40">
      {/* Left sidebar - scrollable nav */}
      <aside
        className={`
          fixed left-0 top-0 z-40 h-full w-64 shrink-0 border-r border-indigo-200/60 bg-white/80 backdrop-blur-xl 
          shadow-lg shadow-indigo-200/20 transition-transform duration-300
          lg:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="sticky top-0 flex h-14 items-center justify-between border-b border-indigo-100 px-4 lg:justify-center">
          <span className="text-sm font-semibold text-indigo-800">Navigation</span>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-100 lg:hidden"
            aria-label="Close menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="h-[calc(100vh-3.5rem)] overflow-y-auto overscroll-contain py-4 px-3">
          <ul className="space-y-0.5">
            {navSections.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => scrollTo(id)}
                  className={`
                    w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors
                    ${activeId === id
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-300/50"
                      : "text-slate-700 hover:bg-indigo-100 hover:text-indigo-800"
                    }
                  `}
                >
                  {label.length > 42 ? label.slice(0, 42) + "…" : label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Mobile sidebar toggle */}
      <button
        type="button"
        onClick={() => setSidebarOpen(true)}
        className="fixed left-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-400/40 lg:hidden"
        aria-label="Open menu"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Overlay when sidebar open on mobile */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close"
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="min-h-screen flex-1 pl-0 pr-4 pt-4 pb-24 lg:pl-72 lg:pr-12 lg:pt-8">
        {/* Hero */}
        <section
          id="hero"
          className="relative mb-16 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-12 text-white shadow-xl shadow-indigo-300/30 sm:px-10 sm:py-16"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.08\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-80" />
          <div className="relative">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              KJV × 흠정역
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-indigo-100 sm:text-xl">
              Spirit, Soul, and Body — Bible verses (KJV only) aligned to the Milk Series lecture, with Korean 흠정역 한글성경전서.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                KJV only
              </span>
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                Category tables
              </span>
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                흠정역
              </span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mb-20">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">Features</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "KJV only",
                desc: "All English text is from the King James Version; no other sources.",
                icon: "📖",
                color: "from-amber-400 to-orange-500",
              },
              {
                title: "Categories",
                desc: "Verses grouped by theme: first principles, blood, fall, salvation, resurrection, and more.",
                icon: "📑",
                color: "from-emerald-400 to-teal-500",
              },
              {
                title: "흠정역 column",
                desc: "Dedicated column for 흠정역 한글성경전서; fill from that translation.",
                icon: "🇰🇷",
                color: "from-rose-400 to-pink-500",
              },
            ].map((f) => (
              <div
                key={f.title}
                className={`rounded-xl bg-gradient-to-br ${f.color} p-5 text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl`}
              >
                <span className="text-2xl">{f.icon}</span>
                <h3 className="mt-2 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-white/90">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Verses intro */}
        <section id="verses" className="mb-8">
          <h2 className="mb-2 text-2xl font-bold text-slate-800">Verses by category</h2>
          <p className="text-slate-600">
            Scroll or use the left sidebar to jump to any category. Each table shows Reference, KJV, and 흠정역 (한글).
          </p>
        </section>

        {/* Category tables */}
        {categories.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            className="mb-16 scroll-mt-24"
          >
            <h2 className="mb-4 text-xl font-bold text-indigo-900 border-b-2 border-indigo-200 pb-2">
              {cat.title}
            </h2>
            <div className="overflow-hidden rounded-xl border border-indigo-200/80 bg-white/90 shadow-md shadow-indigo-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-indigo-200 bg-indigo-50/80">
                      <th className="w-32 whitespace-nowrap px-4 py-3 text-left text-sm font-semibold text-indigo-800">
                        Reference
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-indigo-800">
                        KJV
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-indigo-800">
                        흠정역 (한글)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.verses.map((row) => (
                      <tr
                        key={row.ref}
                        className="border-b border-slate-100 transition hover:bg-indigo-50/50 last:border-0"
                      >
                        <td className="verse-ref whitespace-nowrap px-4 py-3 text-sm font-medium text-slate-600">
                          {row.ref}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-800">
                          {row.kjv}
                        </td>
                        <td className="px-4 py-3 text-sm italic text-slate-600">
                          {row.kr || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ))}

        {/* Footer */}
        <footer id="footer" className="scroll-mt-24 border-t border-indigo-200 pt-8 pb-8">
          <p className="text-slate-600 text-sm">
            Source: King James Version (KJV) only. Korean column is for 흠정역 한글성경전서; fill from that translation.
          </p>
        </footer>
      </main>

      {/* Bottom-right GitHub link */}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 text-white shadow-lg shadow-slate-400/30 transition hover:scale-110 hover:bg-slate-900 hover:shadow-xl"
        aria-label="Open on GitHub"
      >
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.7 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.653-1.295 2.7-1.026 2.7-1.026.544 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
      </a>
    </div>
  );
}
