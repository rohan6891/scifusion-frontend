"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, HelpCircle, Info, ChevronDown } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useState } from "react"

export function SiteHeader() {
  const [featuresOpen, setFeaturesOpen] = useState(false)

  const links = [
    { href: "faq", label: "FAQ", icon: HelpCircle },
    { href: "About", label: "About", icon: Info },
  ]

  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex h-14 items-center justify-between px-6 liquid-glass-header rounded-full">
          {/* Brand Logo - Updated for NovelSeeks */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-semibold tracking-wide text-white text-lg">NovelSeeks</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 text-sm text-white/90 md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className="bg-transparent text-white/90 hover:text-purple-300 data-[state=open]:text-purple-300
                               hover:bg-transparent focus:bg-transparent
                               data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent
                               data-[active=true]:bg-transparent"
                  >
                    Features
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-2 p-3 bg-gray-950/95 backdrop-blur-xl border border-gray-800 rounded-lg">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#hypothesis-generation"
                            className="group relative flex items-start gap-3 rounded-xl p-3 transition-all
                                       hover:bg-white/5 hover:ring-1 hover:ring-purple-300/60
                                       hover:shadow-[0_0_0_1px_rgba(168,85,247,0.25),0_0_20px_rgba(168,85,247,0.15)]"
                          >
                            <div>
                              <div className="text-sm font-medium text-white group-hover:text-purple-300">
                                Hypothesis Generation
                              </div>
                              <p className="text-xs text-gray-400 mt-0.5">AI-powered novel idea discovery</p>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#validation"
                            className="group relative flex items-start gap-3 rounded-xl p-3 transition-all
                                       hover:bg-white/5 hover:ring-1 hover:ring-purple-300/60"
                          >
                            <div>
                              <div className="text-sm font-medium text-white group-hover:text-purple-300">
                                Autonomous Validation
                              </div>
                              <p className="text-xs text-gray-400 mt-0.5">Run simulations & baseline experiments</p>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            href="#feedback-loop"
                            className="group relative flex items-start gap-3 rounded-xl p-3 transition-all
                                       hover:bg-white/5 hover:ring-1 hover:ring-purple-300/60"
                          >
                            <div>
                              <div className="text-sm font-medium text-white group-hover:text-purple-300">
                                Expert Feedback Loop
                              </div>
                              <p className="text-xs text-gray-400 mt-0.5">Incorporate corrections iteratively</p>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-purple-300 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Button
              asChild
              className="bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                         hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                         transition-all"
            >
              <Link href="#contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-700 bg-gray-900/80 text-gray-200 hover:bg-gray-800"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="liquid-glass border-gray-800 p-0 w-64 flex flex-col">
                {/* Brand Header */}
                <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-800">
                  <span className="font-semibold tracking-wide text-white text-lg">NovelSeeks</span>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1 mt-2 text-gray-200">
                  <Collapsible open={featuresOpen} onOpenChange={setFeaturesOpen}>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 hover:bg-gray-900 hover:text-purple-300 transition-colors">
                      <span className="text-sm">Features</span>
                      <ChevronDown
                        className={`h-4 w-4 text-gray-400 transition-transform ${featuresOpen ? "rotate-180" : ""}`}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="flex flex-col bg-gray-900/50 border-l-2 border-purple-300/30 ml-4">
                        <Link
                          href="#hypothesis-generation"
                          className="pl-8 pr-4 py-2.5 hover:bg-gray-900 hover:text-purple-300 transition-colors text-sm"
                        >
                          Hypothesis Generation
                        </Link>
                        <Link
                          href="#validation"
                          className="pl-8 pr-4 py-2.5 hover:bg-gray-900 hover:text-purple-300 transition-colors text-sm"
                        >
                          Autonomous Validation
                        </Link>
                        <Link
                          href="#feedback-loop"
                          className="pl-8 pr-4 py-2.5 hover:bg-gray-900 hover:text-purple-300 transition-colors text-sm"
                        >
                          Expert Feedback
                        </Link>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-900 hover:text-purple-300 transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 text-gray-400">
                        <l.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm">{l.label}</span>
                    </Link>
                  ))}
                </nav>

                {/* CTA Button at Bottom */}
                <div className="mt-auto border-t border-gray-800 p-4">
                  <Button
                    asChild
                    className="w-full bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                               hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                               transition-all"
                  >
                    <Link href="#contact">Get Started</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
