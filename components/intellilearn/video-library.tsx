"use client"

import { useState } from "react"
import { Play, Star, Users, CheckCircle, Atom, Sigma, Scroll } from "lucide-react"
import { cn } from "@/lib/utils"
import { lessons, useApp } from "./app-context"
import { Progress } from "@/components/ui/progress"

interface VideoLibraryProps {
  onSelectLesson: (lessonId: string) => void
}

const subjects = ["All Subjects", "Science", "Mathematics", "History", "Hindi", "English"]

const subjectIcons: Record<string, React.ElementType> = {
  Science: Atom,
  Mathematics: Sigma,
  History: Scroll,
}

const subjectGradients: Record<string, string> = {
  Science: "gradient-science",
  Mathematics: "gradient-math",
  History: "gradient-history",
}

export function VideoLibrary({ onSelectLesson }: VideoLibraryProps) {
  const [activeSubject, setActiveSubject] = useState("All Subjects")
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const { language } = useApp()

  const filteredLessons = activeSubject === "All Subjects" 
    ? lessons 
    : lessons.filter(l => l.subject === activeSubject)

  return (
    <div className="p-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl gradient-hero p-8 mb-8">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">
            {language === "en" ? "Learn Smarter. Not Harder." : "स्मार्ट तरीके से सीखें। मेहनत नहीं।"}
          </h1>
          <p className="text-gray-300 text-lg">
            {language === "en" 
              ? "AI-powered lessons built for every Indian classroom." 
              : "हर भारतीय कक्षा के लिए AI-संचालित पाठ।"}
          </p>
          {/* Animated underline */}
          <div className="mt-2 h-1 w-48 bg-[#00F5FF] rounded-full animate-underline-pulse" />
        </div>
        {/* Background decoration */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-20">
          <div className="absolute right-10 top-10 w-32 h-32 rounded-full bg-[#8B5CF6] blur-3xl" />
          <div className="absolute right-20 bottom-10 w-24 h-24 rounded-full bg-[#00F5FF] blur-3xl" />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {subjects.map((subject) => (
          <button
            key={subject}
            onClick={() => setActiveSubject(subject)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
              activeSubject === subject
                ? "bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]"
                : "bg-[#0D1425] text-gray-400 border border-[#1E293B] hover:border-gray-500"
            )}
          >
            {subject}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => {
          const Icon = subjectIcons[lesson.subject] || Atom
          const gradientClass = subjectGradients[lesson.subject] || "gradient-science"
          const isHovered = hoveredCard === lesson.id
          const isCompleted = lesson.progress === 100

          return (
            <div
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              onMouseEnter={() => setHoveredCard(lesson.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={cn(
                "relative bg-[#0D1425] rounded-xl overflow-hidden cursor-pointer transition-all duration-300",
                isHovered && "transform -translate-y-1 glow-cyan"
              )}
            >
              {/* Completed Ribbon */}
              {isCompleted && (
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-green-500/90 text-white text-xs font-medium px-2 py-1 rounded-full">
                  <CheckCircle className="h-3 w-3" />
                  Completed
                </div>
              )}

              {/* Subject Banner */}
              <div className={cn("relative h-28 flex items-center justify-center", gradientClass)}>
                <div className={cn(
                  "p-4 rounded-full bg-white/20 backdrop-blur-sm transition-all duration-300",
                  isHovered && "scale-110"
                )}>
                  <Icon className="h-8 w-8 text-white drop-shadow-lg" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                <h3 className="font-semibold text-white mb-2 line-clamp-2">
                  {language === "en" ? lesson.title : lesson.titleHi}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#1A2035] text-gray-300">
                    {language === "en" ? lesson.subject : lesson.subjectHi}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#8B5CF6]">
                    {lesson.grade}
                  </span>
                  <span className="text-xs text-gray-400 ml-auto">{lesson.duration}</span>
                </div>

                {/* Progress Bar */}
                {lesson.progress > 0 && (
                  <div className="mb-3">
                    <Progress 
                      value={lesson.progress} 
                      className="h-1.5 bg-[#1A2035]"
                    />
                    <p className="text-xs text-gray-400 mt-1">{lesson.progress}% complete</p>
                  </div>
                )}

                {/* Bottom Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span className="text-xs">{lesson.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400">
                      <Users className="h-3.5 w-3.5" />
                      <span className="text-xs">{lesson.students.toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    className={cn(
                      "flex items-center justify-center h-9 w-9 rounded-full bg-[#00F5FF] text-[#050A18] transition-all",
                      isHovered && "animate-pulse-glow"
                    )}
                  >
                    <Play className="h-4 w-4 ml-0.5" />
                  </button>
                </div>
              </div>

              {/* Animated border on hover */}
              {isHovered && (
                <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-[#00F5FF]" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
