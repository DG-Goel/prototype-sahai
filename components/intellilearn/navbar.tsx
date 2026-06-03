"use client"

import { Search, Headphones, Hand, Moon, Sun, Bell, GraduationCap } from "lucide-react"
import { useApp } from "./app-context"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import type { Screen } from "@/app/page"

interface NavbarProps {
  onNavigate: (screen: Screen) => void
  currentScreen: Screen
}

export function Navbar({ onNavigate, currentScreen }: NavbarProps) {
  const { language, setLanguage, audioOnly, setAudioOnly, gestureControl, setGestureControl, darkMode, setDarkMode } = useApp()

  return (
    <TooltipProvider delayDuration={0}>
      <header className="flex h-14 w-full items-center justify-between bg-[#080E1E] px-4 border-b border-[#1E293B]">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            {/* Brain with circuit pattern */}
            <svg width="32" height="32" viewBox="0 0 32 32" className="text-[#00F5FF]">
              <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
              <path
                d="M10 16c0-3.5 2.5-6 6-6s6 2.5 6 6-2.5 6-6 6-6-2.5-6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="16" cy="12" r="1.5" fill="currentColor" />
              <circle cx="12" cy="16" r="1.5" fill="currentColor" />
              <circle cx="20" cy="16" r="1.5" fill="currentColor" />
              <circle cx="16" cy="20" r="1.5" fill="currentColor" />
              <line x1="16" y1="12" x2="12" y2="16" stroke="currentColor" strokeWidth="1" />
              <line x1="16" y1="12" x2="20" y2="16" stroke="currentColor" strokeWidth="1" />
              <line x1="12" y1="16" x2="16" y2="20" stroke="currentColor" strokeWidth="1" />
              <line x1="20" y1="16" x2="16" y2="20" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
          <span className="text-lg font-bold text-[#00F5FF] text-glow-cyan">IntelliLearn</span>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search lessons, topics, subjects…"
              className="w-full h-9 pl-10 pr-4 rounded-lg bg-[#0D1425] border border-[#1E293B] text-white placeholder:text-gray-500 focus:outline-none focus:border-[#00F5FF] focus:ring-1 focus:ring-[#00F5FF]/30 transition-all"
            />
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="flex items-center h-8 px-3 rounded-full bg-[#0D1425] border border-[#1E293B] text-sm font-medium hover:border-[#00F5FF] transition-colors"
          >
            <span className={cn(language === "en" ? "text-[#00F5FF]" : "text-gray-400")}>EN</span>
            <span className="mx-1 text-gray-600">|</span>
            <span className={cn(language === "hi" ? "text-[#00F5FF]" : "text-gray-400")}>हिंदी</span>
          </button>

          {/* Audio Only Toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => setAudioOnly(!audioOnly)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                  audioOnly ? "bg-[#00F5FF] text-[#050A18]" : "bg-[#0D1425] text-gray-400 hover:text-white"
                )}
              >
                <Headphones className="h-4 w-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="bg-[#0D1425] text-white border-[#1E293B]">
              Save data — 2G friendly
            </TooltipContent>
          </Tooltip>

          {/* Gesture Control Toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => setGestureControl(!gestureControl)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                  gestureControl ? "bg-[#00F5FF] text-[#050A18]" : "bg-[#0D1425] text-gray-400 hover:text-white"
                )}
              >
                <Hand className="h-4 w-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="bg-[#0D1425] text-white border-[#1E293B]">
              Gesture Control
            </TooltipContent>
          </Tooltip>

          {/* Dark/Light Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D1425] text-gray-400 hover:text-white transition-colors"
          >
            {darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Notification Bell */}
          <button className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D1425] text-gray-400 hover:text-white transition-colors">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] bg-[#EF4444] text-white border-0">
              3
            </Badge>
          </button>

          {/* Teacher View Button */}
          <button
            onClick={() => onNavigate(currentScreen === "teacher-dashboard" ? "home" : "teacher-dashboard")}
            className={cn(
              "flex items-center gap-2 h-8 px-4 rounded-lg font-medium text-sm transition-all",
              currentScreen === "teacher-dashboard"
                ? "bg-[#00F5FF] text-[#050A18]"
                : "bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
            )}
          >
            <GraduationCap className="h-4 w-4" />
            {currentScreen === "teacher-dashboard" ? "Student View" : "Teacher View"}
          </button>
        </div>
      </header>
    </TooltipProvider>
  )
}
