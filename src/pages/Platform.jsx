"use client"

import BubbleBackground from "@/components/BubbleBackground"

export default function Platform() {
  return (
    <BubbleBackground interactive>
      <div className="relative min-h-screen text-white pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-8">

          {/* Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold">Platform</h2>
            <p className="text-gray-400 mt-2 max-w-2xl">
              Infrastructure for issuing, managing and trading fractionalized assets.
              Built for issuers, investors, and marketplaces.
            </p>
          </div>

          {/* Core Features Grid */}
          <div className="grid gap-8 md:grid-cols-3 mb-16">

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:border-green-500/30 transition">
              <h3 className="text-lg font-semibold mb-3">Issuer Tools</h3>
              <p className="text-gray-400 text-sm">
                Token issuance controls, compliance modules, cap tables,
                and real-time performance tracking.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:border-green-500/30 transition">
              <h3 className="text-lg font-semibold mb-3">Investor Dashboard</h3>
              <p className="text-gray-400 text-sm">
                Portfolio views, yield analytics, secondary market activity,
                and automated reporting.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:border-green-500/30 transition">
              <h3 className="text-lg font-semibold mb-3">Developer API</h3>
              <p className="text-gray-400 text-sm">
                REST endpoints, SDKs, webhook support and seamless wallet
                integration for marketplaces.
              </p>
            </div>

          </div>

          {/* Integrations Section */}
          <div className="mb-16">
            <h3 className="text-xl font-semibold mb-6">Integrations</h3>

            <div className="grid gap-6 md:grid-cols-3">

              <div className="bg-white/5 border border-white/10 rounded-lg p-5 backdrop-blur-md">
                <h4 className="font-semibold mb-2">Wallet Connectors</h4>
                <p className="text-sm text-gray-400">
                  MetaMask, WalletConnect and custom enterprise wallets.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-5 backdrop-blur-md">
                <h4 className="font-semibold mb-2">Marketplaces</h4>
                <p className="text-sm text-gray-400">
                  Primary issuance modules and cross-listing support.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-5 backdrop-blur-md">
                <h4 className="font-semibold mb-2">Custody & Settlement</h4>
                <p className="text-sm text-gray-400">
                  Secure asset custody and institutional-grade settlement.
                </p>
              </div>

            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-green-500/10 to-green-400/5 border border-green-500/20 rounded-xl p-8 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">

            <div>
              <h4 className="text-lg font-semibold mb-2">
                Ready to integrate?
              </h4>
              <p className="text-gray-400 text-sm">
                Access developer documentation or request early integration access.
              </p>
            </div>

            <div className="flex gap-4">
              <button className="px-5 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition">
                View Docs
              </button>
              <button className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-green-500/30 transition">
                Contact Team
              </button>
            </div>

          </div>

        </div>
      </div>
    </BubbleBackground>
  )
}