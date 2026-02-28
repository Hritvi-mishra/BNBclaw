import { BackgroundPaths } from "@/components/BackgroundPaths"
import BubbleBackground from "@/components/BubbleBackground"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"
import { BlurFade } from "@/components/ui/blur-fade"
import { FloatingTokens } from "@/components/FloatingTokens"
import { useEffect, useMemo, useState } from "react"

// Pages
import Home from "./pages/Home"
import WhyUs from "./pages/WhyUs"
import Platform from "./pages/Platform"
import Assets from "./pages/Assets"
import Blog from "./pages/Blog"
import GetStarted from "./pages/GetStarted"
import LearnMore from "./pages/LearnMore"
import Contact from "./pages/Contact"

export default function App() {
  const [route, setRoute] = useState(() => (window.location.hash ? window.location.hash.replace(/^#\//, "") : "home"))

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash ? window.location.hash.replace(/^#\//, "") : "home")
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const RouteView = useMemo(() => {
    switch (route) {
      case "home":
        return <Home />
      case "contact":
        return <Contact />
      case "why-us":
        return <WhyUs />
      case "platform":
        return <Platform />
      case "assets":
        return <Assets />
      case "blog":
        return <Blog />
      case "get-started":
        return <GetStarted />
      case "learn-more":
        return <LearnMore />
      default:
        return <Home />
    }
  }, [route])

  return (
    <BackgroundPaths active={route === "home"}>
      {/* Navbar */}
      <nav className="absolute left-0 right-0 top-0 z-50 flex items-center justify-between px-8 py-6 text-white max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-2 text-xl font-medium tracking-wide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 22h20L12 2z" /></svg>
          BNBClaws
        </div>
        <div className="hidden md:flex items-center rounded-full border border-white/10 bg-black/40 p-1 backdrop-blur-md">
          <a href="#/home" className="rounded-full bg-white/10 px-6 py-2 text-xs font-medium text-white transition-colors">Home</a>
          <a href="#/why-us" className="rounded-full px-6 py-2 text-xs font-medium text-gray-400 transition-colors hover:text-white">Why Us</a>
          <a href="#/platform" className="rounded-full px-6 py-2 text-xs font-medium text-gray-400 transition-colors hover:text-white">Platform</a>
          <a href="#/assets" className="rounded-full px-6 py-2 text-xs font-medium text-gray-400 transition-colors hover:text-white">Assets</a>
          <a href="#/blog" className="rounded-full px-6 py-2 text-xs font-medium text-gray-400 transition-colors hover:text-white">Blog</a>
        </div>
        <div>
          <button onClick={() => (window.location.hash = "#/contact")} className="rounded-full border border-white/20 bg-transparent px-6 py-2 text-xs font-medium text-white transition-colors hover:bg-white/5">
            Contact Us
          </button>
        </div>
      </nav>

      {/* 3D Floating Tokens - only show on home route */}
      {route === "home" && <FloatingTokens />}

      {/* Bubble background on every nav page except home */}
      {route !== "home" && <BubbleBackground className="z-0" interactive={false} />}

      {/* Route view - pages use the same app CSS */}
      {RouteView}

    </BackgroundPaths>
  )
}