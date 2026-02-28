export default function LearnMore() {
  return (
    <div className="flex h-full w-full items-center justify-center pb-16 pt-28 z-20 max-w-7xl mx-auto px-8">
      <div className="w-full max-w-3xl bg-gradient-to-br from-green-900/10 via-green-600/6 to-green-400/4 rounded-xl p-10 backdrop-blur-sm border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.08)]">
        <h2 className="text-3xl font-bold text-white mb-4">Learn More</h2>
        <p className="text-gray-300">Deep dives, technical docs, and whitepapers about how our platform operates and the economics behind fractional assets.</p>

        <div className="mt-6 space-y-4">
          <a className="block p-4 bg-white/3 rounded-lg border border-white/6 text-gray-300" href="#">Whitepaper — Tokenization Mechanics</a>
          <a className="block p-4 bg-white/3 rounded-lg border border-white/6 text-gray-300" href="#">Developer Guide — APIs & SDKs</a>
          <a className="block p-4 bg-white/3 rounded-lg border border-white/6 text-gray-300" href="#">Compliance Overview</a>
        </div>

        <p className="text-gray-400 mt-6 text-sm">For enterprise inquiries or detailed datasets, reach out via the Contact page.</p>
      </div>
    </div>
  )
}
