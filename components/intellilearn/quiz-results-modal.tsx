"use client"

import { useEffect, useState } from "react"
import { X, CheckCircle, XCircle, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp } from "./app-context"

interface QuizResultsModalProps {
  isOpen: boolean
  onClose: () => void
  score: number
  total: number
  answers: Record<number, number | null>
  questions: Array<{ id: number; question: string; correct: number }>
  onViewReport: () => void
}

// Mock class performance data
const classPerformance = [78, 65, 31, 79, 72]

export function QuizResultsModal({
  isOpen,
  onClose,
  score,
  total,
  answers,
  questions,
  onViewReport,
}: QuizResultsModalProps) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const { language } = useApp()
  const percentage = Math.round((score / total) * 100)

  useEffect(() => {
    if (isOpen) {
      setAnimatedScore(0)
      const timer = setTimeout(() => {
        setAnimatedScore(percentage)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isOpen, percentage])

  if (!isOpen) return null

  // Calculate stroke dashoffset for circular progress
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-[560px] max-h-[90vh] overflow-y-auto bg-[#0D1425] rounded-2xl border border-[#8B5CF6]/30 glow-violet animate-fade-slide-in">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#1A2035] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-8">
          {/* Score Circle */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-32 h-32">
              {/* Background circle */}
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="45"
                  fill="none"
                  stroke="#1A2035"
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <circle
                  cx="64"
                  cy="64"
                  r="45"
                  fill="none"
                  stroke="#00F5FF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000 ease-out"
                  style={{ filter: "drop-shadow(0 0 8px #00F5FF)" }}
                />
              </svg>
              {/* Score text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{score}/{total}</span>
              </div>
            </div>
            
            <h2 className="mt-4 text-xl font-bold text-white">
              {language === "en" ? "Great work!" : "बहुत बढ़िया!"} {language === "en" ? `You scored ${percentage}%` : `आपका स्कोर ${percentage}%`}
            </h2>
            <p className="text-gray-400 text-sm">
              {language === "en" 
                ? "You're above the class average of 62%." 
                : "आप कक्षा के औसत 62% से ऊपर हैं।"}
            </p>
          </div>

          {/* Per-Question Results */}
          <div className="space-y-2 mb-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-3">
              {language === "en" ? "Per-Question Results" : "प्रश्न-वार परिणाम"}
            </h3>
            {questions.map((q, i) => {
              const userAnswer = answers[q.id]
              const isCorrect = userAnswer === q.correct
              const classCorrect = classPerformance[i]
              const isStruggled = classCorrect < 50

              return (
                <div 
                  key={q.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg",
                    isStruggled ? "bg-red-500/10 border border-red-500/20" : "bg-[#1A2035]"
                  )}
                >
                  <span className="text-sm font-medium text-gray-400 w-8">Q{q.id}</span>
                  <span className="flex-1 text-sm text-gray-300 truncate">{q.question}</span>
                  <div className="flex items-center gap-3">
                    {isCorrect ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-400" />
                    )}
                    <span className={cn(
                      "text-xs w-16 text-right",
                      classCorrect < 50 ? "text-red-400" : "text-gray-400"
                    )}>
                      {classCorrect}% class
                    </span>
                    {isStruggled && (
                      <span className="flex items-center gap-1 text-xs text-red-400">
                        <AlertTriangle className="h-3 w-3" />
                        Struggled
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="flex-1 py-3 rounded-lg border border-[#8B5CF6] text-[#8B5CF6] font-medium hover:bg-[#8B5CF6]/10 transition-colors"
            >
              {language === "en" ? "Review Mistakes" : "गलतियों की समीक्षा करें"}
            </button>
            <button 
              onClick={onViewReport}
              className="flex-1 py-3 rounded-lg bg-[#00F5FF] text-[#050A18] font-medium hover:opacity-90 transition-opacity"
            >
              {language === "en" ? "See Class Report →" : "कक्षा रिपोर्ट देखें →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
