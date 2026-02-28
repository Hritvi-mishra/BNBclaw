"use client"

import BubbleBackground from "@/components/BubbleBackground"

export default function Assets() {
  return (
    <BubbleBackground interactive>
      <div className="relative min-h-screen text-white pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold">Assets</h2>
              <p className="text-gray-400 mt-2">
                Browse and invest in fractionalized premium assets.
              </p>
            </div>

            <button className="px-5 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition">
              + List Asset
            </button>
          </div>

          {/* Filter Bar */}
          <div className="flex gap-4 mb-8 flex-wrap">
            <button className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-sm">
              All
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
              Real Estate
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
              Art
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
              High Yield
            </button>
          </div>

          {/* Asset Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* Asset Card 1 */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-2">
                Art Collection — 2026
              </h3>

              <div className="text-sm text-gray-400 mb-4">
                Rare digital art pieces fractionalized for wider access.
              </div>

              <div className="flex justify-between text-sm mb-4">
                <span className="text-gray-400">Yield</span>
                <span className="text-green-400 font-semibold">3.2%</span>
              </div>

              <div className="flex justify-between text-sm mb-6">
                <span className="text-gray-400">Min Investment</span>
                <span>$500</span>
              </div>

              <button className="w-full py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition">
                View Asset
              </button>
            </div>

            {/* Asset Card 2 */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-green-500/30 transition backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-2">
                Real Estate Trust — Midtown
              </h3>

              <div className="text-sm text-gray-400 mb-4">
                Commercial property exposure via tokenized fractions.
              </div>

              <div className="flex justify-between text-sm mb-4">
                <span className="text-gray-400">Yield</span>
                <span className="text-green-400 font-semibold">5.1%</span>
              </div>

              <div className="flex justify-between text-sm mb-6">
                <span className="text-gray-400">Min Investment</span>
                <span>$1,000</span>
              </div>

              <button className="w-full py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition">
                View Asset
              </button>
            </div>

          </div>
        </div>
      </div>
    </BubbleBackground>
  )
}