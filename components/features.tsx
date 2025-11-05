"use client"

import { useEffect, useState } from "react"
import { Star, Zap, GitBranch, BarChart3 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FeaturesContent {
  title: string
  subtitle: string
}

const defaultContent: FeaturesContent = {
  title: "Transforming Scientific Research",
  subtitle: "Discover how NovelSeeks accelerates hypothesis generation and validation",
}

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent)

  useEffect(() => {
    const savedContent = localStorage.getItem("novelseeks-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.features) {
          setContent(parsed.features)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        {content.title}
      </h2>
      <p className="text-center text-gray-400 mb-12">{content.subtitle}</p>

      <div className="grid gap-6 md:grid-cols-2">
        {/* AI-Powered Hypothesis Generation */}
        <Card className="liquid-glass border border-white/20">
          <CardHeader>
            <div className="flex items-start gap-3">
              <Zap className="h-6 w-6 text-lime-300 mt-1 flex-shrink-0" />
              <div>
                <p className="text-[11px] tracking-widest text-white/80">CAPABILITY 01</p>
                <CardTitle className="mt-1 text-xl text-white">AI-Powered Hypothesis Generation</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-400 leading-relaxed">
              Leverage our multi-agent framework to generate novel, scientifically-grounded hypotheses. The system
              autonomously proposes research ideas tailored to your specific domain and objectives, accelerating the
              initial discovery phase.
            </p>
          </CardContent>
        </Card>

        {/* Autonomous Validation */}
        <Card className="liquid-glass border border-white/20">
          <CardHeader>
            <div className="flex items-start gap-3">
              <GitBranch className="h-6 w-6 text-lime-300 mt-1 flex-shrink-0" />
              <div>
                <p className="text-[11px] tracking-widest text-white/80">CAPABILITY 02</p>
                <CardTitle className="mt-1 text-xl text-white">Autonomous Validation & Testing</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-400 leading-relaxed">
              Run simulations, baseline experiments, and comprehensive testing without manual intervention. The system
              validates each hypothesis and provides detailed results for your expert review.
            </p>
          </CardContent>
        </Card>

        {/* Expert Feedback Loop */}
        <Card className="liquid-glass border border-white/20">
          <CardHeader>
            <div className="flex items-start gap-3">
              <Star className="h-6 w-6 text-lime-300 mt-1 flex-shrink-0" />
              <div>
                <p className="text-[11px] tracking-widest text-white/80">CAPABILITY 03</p>
                <CardTitle className="mt-1 text-xl text-white">Expert Feedback Integration</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-400 leading-relaxed">
              Incorporate expert corrections and domain knowledge into the research loop. The system learns from
              feedback to iteratively improve hypothesis quality and experiment design.
            </p>
          </CardContent>
        </Card>

        {/* Performance Tracking */}
        <Card className="liquid-glass border border-white/20">
          <CardHeader>
            <div className="flex items-start gap-3">
              <BarChart3 className="h-6 w-6 text-lime-300 mt-1 flex-shrink-0" />
              <div>
                <p className="text-[11px] tracking-widest text-white/80">CAPABILITY 04</p>
                <CardTitle className="mt-1 text-xl text-white">Comprehensive Experiment Tracking</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-400 leading-relaxed">
              Monitor all experiments, outcomes, and performance metrics in one unified dashboard. Get actionable
              insights from your research workflow with detailed logging and reporting.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Supported Domains */}
      <div className="mt-16 pt-12 border-t border-white/10">
        <h3 className="text-center text-2xl font-bold text-white mb-8">Domains We Support</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Bioinformatics", desc: "Gene sequences, protein folding, drug discovery" },
            { title: "Materials Science", desc: "Polymer design, crystal structures, alloys" },
            { title: "Environmental Modeling", desc: "Climate patterns, ecosystems, sustainability" },
          ].map((domain, i) => (
            <div
              key={i}
              className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-lime-300/30 transition-colors"
            >
              <h4 className="font-semibold text-white mb-2">{domain.title}</h4>
              <p className="text-sm text-gray-400">{domain.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
