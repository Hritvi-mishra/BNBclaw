import { BlurFade } from "@/components/ui/blur-fade"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"

export default function Home() {
  return (
    <div className="flex h-full w-full flex-col justify-center overflow-y-auto pb-16 pt-24 z-20 max-w-7xl mx-auto px-8">
      <div className="flex flex-col items-start w-full lg:w-[50%]">
        <BlurFade delay={0.25} inView>
          <h1 className="z-20 text-left text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl">
            Investing With BNBClaws
          </h1>
        </BlurFade>

        <BlurFade delay={0.4} inView>
          <p className="z-20 mt-8 max-w-xl text-left text-sm leading-relaxed text-gray-400 sm:text-base">
            Simplified Asset Fractionalization with<br />Unrivaled Market Access via BNBClaws. Look beyond boundaries.
          </p>
        </BlurFade>

        <BlurFade delay={0.55} inView>
          <div className="z-20 mt-10 flex items-center gap-4">
            <InteractiveHoverButton onClick={() => (window.location.hash = "#/get-started")}>Get Started</InteractiveHoverButton>
            <InteractiveHoverButton className="border-green-400 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]" onClick={() => (window.location.hash = "#/learn-more") }>
              Learn More
            </InteractiveHoverButton>
          </div>
        </BlurFade>
      </div>
    </div>
  )
}
