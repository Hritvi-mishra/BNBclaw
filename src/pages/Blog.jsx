"use client"

import BubbleBackground from "@/components/BubbleBackground"

export default function Blog() {
  return (
    <BubbleBackground interactive>
      <div className="relative min-h-screen text-white pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-8">

          {/* Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold">Blog</h2>
            <p className="text-gray-400 mt-2">
              Insights, market updates, and ecosystem developments.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-4 mb-10 flex-wrap">
            <button className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-sm">
              All
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
              Market Updates
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
              Education
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
              Announcements
            </button>
          </div>

          {/* Blog Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {/* Post 1 */}
            <article className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-3">
                Market Update: Asset Tokenization Trends
              </h3>

              <p className="text-gray-400 text-sm mb-6">
                A deep dive into the evolving tokenization landscape and
                emerging opportunities in real-world assets.
              </p>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Mar 2026</span>
                <button className="text-green-400 hover:text-green-300 transition">
                  Read →
                </button>
              </div>
            </article>

            {/* Post 2 */}
            <article className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-3">
                How Fractional Ownership Works
              </h3>

              <p className="text-gray-400 text-sm mb-6">
                Understanding custody, token issuance, governance, and
                secondary trading in fractionalized ecosystems.
              </p>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Feb 2026</span>
                <button className="text-green-400 hover:text-green-300 transition">
                  Read →
                </button>
              </div>
            </article>

            {/* Post 3 */}
            <article className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-3">
                Platform Roadmap: Q2 Expansion
              </h3>

              <p className="text-gray-400 text-sm mb-6">
                Upcoming feature releases including liquidity pools,
                governance modules, and institutional onboarding.
              </p>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Jan 2026</span>
                <button className="text-green-400 hover:text-green-300 transition">
                  Read →
                </button>
              </div>
            </article>

          </div>
        </div>
      </div>
    </BubbleBackground>
  )
}