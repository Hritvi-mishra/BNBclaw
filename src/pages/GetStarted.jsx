import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function GetStarted() {
  return (
    <section className="relative flex items-center justify-center px-6 py-32 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 
          bg-green-500/20 blur-[180px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-4xl"
      >
        <div className="relative p-12 rounded-3xl border border-green-500/30 
          bg-gradient-to-br from-black/70 via-green-950/40 to-black/60
          backdrop-blur-xl shadow-[0_0_120px_rgba(34,197,94,0.25)]
          overflow-hidden"
        >

          {/* Animated Border Glow */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none 
            bg-gradient-to-r from-transparent via-green-400/30 to-transparent 
            blur-xl opacity-40 animate-pulse" />

          <div className="relative z-10 text-center">

            <h2 className="text-5xl font-extrabold text-white tracking-tight mb-6">
              Launch Your <span className="text-green-400">BNBClaws</span> Journey
            </h2>

            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Plug in. Connect your wallet. Start hunting arbitrage opportunities 
              in seconds. This isn’t onboarding — it’s ignition.
            </p>

            <div className="flex items-center justify-center gap-6">
              
              <button className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl 
                bg-green-500 hover:bg-green-400 text-black font-semibold 
                transition-all duration-300 shadow-lg hover:shadow-green-500/40"
              >
                Start Now
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button className="px-8 py-4 rounded-xl border border-green-500/40 
                text-green-400 hover:bg-green-500/10 transition-all duration-300"
              >
                View Docs
              </button>

            </div>

          </div>
        </div>
      </motion.div>
    </section>
  )
}