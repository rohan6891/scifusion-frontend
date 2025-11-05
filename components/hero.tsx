import { Button } from "@/components/ui/button"

export function Hero() {
  const buttonNew = (
    <Button asChild className="rounded-full bg-lime-400 px-6 text-black hover:bg-lime-300">
      <a href="#contact" target="_blank" rel="noopener noreferrer">
        Start Discovering Now
      </a>
    </Button>
  )

  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="mb-5 flex items-center gap-2">
            <p className="text-sm uppercase tracking-[0.25em] text-lime-300/80">NovelSeeks</p>
          </div>
          <h1 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">ACCELERATE</span>
            <span className="block text-lime-300 drop-shadow-[0_0_20px_rgba(132,204,22,0.35)]">
              SCIENTIFIC DISCOVERY
            </span>
            <span className="block">WITH AI HYPOTHESES</span>
          </h1>
          <div className="mt-6">{buttonNew}</div>

          {/* Research domain cards */}
          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {phoneData.map((p, i) => {
              const visibility = i <= 2 ? "block" : i === 3 ? "hidden md:block" : i === 4 ? "hidden xl:block" : "hidden"

              return (
                <div key={i} className={visibility}>
                  <PhoneCard title={p.title} sub={p.sub} tone={p.tone} gradient={p.gradient} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneCard({
  title = "Hypothesis",
  sub = "AI-generated research ideas",
  tone = "discovery",
  gradient = "from-[#0f172a] via-[#14532d] to-[#052e16]",
}: {
  title?: string
  sub?: string
  tone?: string
  gradient?: string
}) {
  return (
    <div className="relative rounded-[28px] glass-border bg-neutral-900 p-2">
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-neutral-800 to-neutral-900 flex items-center justify-center border border-white/10">
        {/* Placeholder for research visualization */}
        <div className="relative z-10 p-6 text-center space-y-4">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
          <div className="space-y-2">
            <div className="text-2xl font-bold leading-snug text-white/90">{title}</div>
            <p className="text-xs text-white/70">{sub}</p>
            <div className="mt-3 inline-flex items-center rounded-full bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-lime-300">
              {tone}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const phoneData = [
  {
    title: "Generation",
    sub: "Multi-agent framework creates novel ideas.",
    tone: "Discovery",
  },
  {
    title: "Validation",
    sub: "Autonomous simulations & experiments.",
    tone: "Testing",
  },
  {
    title: "Feedback",
    sub: "Expert corrections & improvements.",
    tone: "Iteration",
  },
  {
    title: "Metrics",
    sub: "Track experiments & performance.",
    tone: "Analysis",
  },
  {
    title: "Scale",
    sub: "Works across multiple domains.",
    tone: "Expansion",
  },
]
