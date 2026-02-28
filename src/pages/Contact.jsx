export default function Contact() {
  return (
    <div className="flex h-full w-full items-center justify-center pb-16 pt-28 z-20 max-w-7xl mx-auto px-8">
      <div className="w-full max-w-3xl bg-gradient-to-br from-green-900/10 via-green-600/6 to-green-400/4 rounded-xl p-10 backdrop-blur-sm border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.08)]">
        <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
        <p className="text-gray-300 mb-6">Have questions or need help? Send us a message and our team will respond shortly.</p>

        <form className="space-y-4">
          <input aria-label="name" placeholder="Your name" className="w-full bg-white/5 border border-white/6 rounded-md px-4 py-2 text-white placeholder-gray-400" />
          <input aria-label="email" placeholder="Email" className="w-full bg-white/5 border border-white/6 rounded-md px-4 py-2 text-white placeholder-gray-400" />
          <textarea aria-label="message" placeholder="Message" rows={5} className="w-full bg-white/5 border border-white/6 rounded-md px-4 py-2 text-white placeholder-gray-400" />

          <div className="flex items-center gap-4">
            <button type="submit" className="rounded-full bg-green-600 px-6 py-2 text-sm font-medium text-white">Send Message</button>
            <button type="button" className="rounded-full border border-white/10 px-6 py-2 text-sm text-white">Join Community</button>
          </div>
        </form>
      </div>
    </div>
  )
}
