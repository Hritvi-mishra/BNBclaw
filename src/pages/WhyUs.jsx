export default function WhyUs() {
  return (
    <div className="flex h-full w-full items-center justify-center pb-16 pt-28 z-20 max-w-7xl mx-auto px-8">
      <div className="w-full max-w-6xl rounded-xl p-6 lg:p-10 backdrop-blur-sm bg-gradient-to-br from-green-900/10 via-green-700/6 to-green-400/6 border border-green-500/20 shadow-[0_0_60px_rgba(34,197,94,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - title + intro */}
          <div className="col-span-1 lg:col-span-1 flex flex-col justify-start gap-4">
            <h2 className="text-3xl font-bold text-white">Why BNBClaws</h2>
            <p className="text-gray-300">Secure, compliant fractionalization and market access built for modern investors and institutional workflows.</p>

            <div className="mt-4 space-y-3">
              <button className="w-full text-left bg-white/5 hover:bg-white/6 px-4 py-2 rounded-lg flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" className="text-green-400"><path fill="currentColor" d="M12 2L2 22h20L12 2z"/></svg>
                <div>
                  <div className="text-sm font-semibold text-white">Start Issuing</div>
                  <div className="text-xs text-gray-400">Create and fractionalize assets in minutes</div>
                </div>
              </button>

              <button className="w-full text-left bg-white/5 hover:bg-white/6 px-4 py-2 rounded-lg flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" className="text-green-400"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>
                <div>
                  <div className="text-sm font-semibold text-white">Integrations</div>
                  <div className="text-xs text-gray-400">Wallets, custody and marketplace partners</div>
                </div>
              </button>
            </div>
          </div>

          {/* Middle column - features list */}
          <div className="col-span-2 lg:col-span-1">
            <div className="grid gap-4">
              <div className="p-4 bg-white/3 rounded-lg border border-green-500/10 flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg width="28" height="28" viewBox="0 0 24 24" className="text-green-400"><path fill="currentColor" d="M12 2L2 22h20L12 2z"/></svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Fractional Ownership</h3>
                  <p className="text-gray-300 mt-1 text-sm">Tokenize assets into tradable fractions with custody and provenance built-in.</p>
                </div>
              </div>

              <div className="p-4 bg-white/3 rounded-lg border border-green-500/10 flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg width="28" height="28" viewBox="0 0 24 24" className="text-green-400"><path fill="currentColor" d="M3 12h18v2H3z"/></svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Institutional Compliance</h3>
                  <p className="text-gray-300 mt-1 text-sm">Support for KYC/AML, audited contracts, and partner custody integrations.</p>
                </div>
              </div>

              <div className="p-4 bg-white/3 rounded-lg border border-green-500/10 flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg width="28" height="28" viewBox="0 0 24 24" className="text-green-400"><path fill="currentColor" d="M12 2L2 22h20L12 2z"/></svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Low Cost Settlement</h3>
                  <p className="text-gray-300 mt-1 text-sm">Efficient batching and off-chain optimizations to keep fees low.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - mock app panel */}
          <div className="col-span-1 lg:col-span-1">
            <div className="bg-black/20 rounded-xl p-4 border border-green-400/10 shadow-[0_10px_40px_rgba(34,197,94,0.06)]">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-300">Total Assets</div>
                  <div className="text-2xl font-bold text-white">1,284</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-300">Volume (30d)</div>
                  <div className="text-lg font-semibold text-green-300">$12.4M</div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="p-3 bg-white/5 rounded-md">
                  <div className="text-xs text-gray-300">Active Issuers</div>
                  <div className="text-lg font-semibold text-white">86</div>
                </div>
                <div className="p-3 bg-white/5 rounded-md">
                  <div className="text-xs text-gray-300">Open Offers</div>
                  <div className="text-lg font-semibold text-white">214</div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button className="flex-1 rounded-full bg-green-500 px-4 py-2 text-sm font-medium text-black">Launch Asset</button>
                <button className="rounded-full border border-green-400/40 px-3 py-2 text-sm text-white">Docs</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
