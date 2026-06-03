"use client"

import { useState } from "react"
import { Home, TrendingUp, Library, History, Users, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { Screen } from "@/app/page"

interface SidebarProps {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}

const navItems = [
  { icon: Home, label: "Home", screen: "home" as Screen },
  { icon: TrendingUp, label: "Trending", screen: "home" as Screen },
  { icon: Library, label: "Library", screen: "home" as Screen },
  { icon: History, label: "History", screen: "home" as Screen },
  { icon: Users, label: "Subscriptions", screen: "home" as Screen },
]

export function Sidebar({ currentScreen, onNavigate }: SidebarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <TooltipProvider delayDuration={0}>
      <aside className="flex h-full w-16 flex-col items-center bg-[#080E1E] py-4">
        {/* Top Navigation Items */}
        <nav className="flex flex-1 flex-col items-center gap-2">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = index === 0 && currentScreen === "home"
            
            return (
              <Tooltip key={item.label}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => onNavigate(item.screen)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={cn(
                      "relative flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200",
                      isActive 
                        ? "text-[#00F5FF] glow-cyan" 
                        : "text-gray-400 hover:text-white hover:bg-[#1A2035]"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {isActive && (
                      <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[#00F5FF]" />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="bg-[#0D1425] text-white border-[#1E293B]">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            )
          })}
        </nav>

        {/* Bottom Avatar */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#00F5FF] text-white font-semibold text-sm hover:opacity-90 transition-opacity">
              <User className="h-5 w-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="bg-[#0D1425] text-white border-[#1E293B]">
            Profile
          </TooltipContent>
        </Tooltip>
      </aside>
    </TooltipProvider>
  )
}
