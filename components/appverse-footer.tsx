"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Twitter, Mail } from "lucide-react"

interface FooterContent {
  tagline: string
  copyright: string
}

const defaultContent: FooterContent = {
  tagline: "Accelerate scientific discovery through intelligent hypothesis generation and validation.",
  copyright: "© 2025 — NovelSeeks Research AI",
}

export function AppverseFooter() {
  const [content, setContent] = useState<FooterContent>(defaultContent)

  useEffect(() => {
    const savedContent = localStorage.getItem("novelseeks-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.footer) {
          setContent(parsed.footer)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section className="text-white">
      {/* Contact CTA */}
      <div className="container mx-auto px-4 pt-12 sm:pt-16">
        <div className="flex justify-center">
          <Button
            asChild
            className="rounded-full bg-lime-400 px-6 py-2 text-sm font-medium text-black shadow-[0_0_20px_rgba(163,230,53,0.35)] hover:bg-lime-300"
          >
            <a href="#contact">Get Started Today</a>
          </Button>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <Card className="relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-10">
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            {/* Left copy */}
            <div>
              <p className="mb-2 text-[11px] tracking-widest text-lime-300">RESEARCH SIMPLIFIED</p>
              <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                From hypothesis to discovery in a closed-loop cycle
              </h3>
              <p className="mt-2 max-w-prose text-sm text-neutral-400">
                Our AI-powered system handles hypothesis generation, validation, and expert feedback integration. Focus
                on the science, let NovelSeeks handle the acceleration.
              </p>
            </div>

            {/* Right content */}
            <div className="mx-auto w-full max-w-[320px]">
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="text-lime-300 font-bold">✓</div>
                  <p className="text-gray-200">Multi-agent hypothesis generation framework</p>
                </div>
                <div className="flex gap-3">
                  <div className="text-lime-300 font-bold">✓</div>
                  <p className="text-gray-200">Autonomous simulation & baseline experiments</p>
                </div>
                <div className="flex gap-3">
                  <div className="text-lime-300 font-bold">✓</div>
                  <p className="text-gray-200">Expert feedback integration & iteration</p>
                </div>
                <div className="flex gap-3">
                  <div className="text-lime-300 font-bold">✓</div>
                  <p className="text-gray-200">Real-time tracking & performance metrics</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 pb-20 md:pb-10">
        <div className="container mx-auto px-4 py-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-semibold text-white">NovelSeeks</span>
              </div>
              <p className="max-w-sm text-sm text-neutral-400">{content.tagline}</p>
            </div>

            {/* Navigation */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-2">
              <div>
                <h5 className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">Navigation</h5>
                <ul className="space-y-2 text-sm text-neutral-300">
                  {["Home", "Features", "FAQ", "About"].map((item) => (
                    <li key={item}>
                      <Link href={`#${item.toLowerCase()}`} className="hover:text-lime-300">
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">Connect</h5>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-neutral-400" />
                    <a href="mailto:info@novelseeks.app" className="hover:text-lime-300" aria-label="Email NovelSeeks">
                      Email
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Twitter className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://twitter.com/novelseeks"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-lime-300"
                      aria-label="Follow NovelSeeks on X/Twitter"
                    >
                      X/Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
            <p>{content.copyright}</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-lime-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-lime-300">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}
