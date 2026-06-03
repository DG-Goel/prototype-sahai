"use client"

import { useState } from "react"
import { ArrowLeft, Bell, FileText, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp, atRiskStudents } from "./app-context"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"

interface StudentDetailViewProps {
  studentId: string | null
  onBack: () => void
}

const weakTopics = [
  { name: "Photosynthesis", strength: 28, quizzes: 3, doubts: 2, color: "bg-red-500" },
  { name: "Cell Division", strength: 35, quizzes: 4, doubts: 1, color: "bg-red-500" },
  { name: "Respiration", strength: 52, quizzes: 2, doubts: 3, color: "bg-yellow-500" },
  { name: "Nutrition", strength: 74, quizzes: 3, doubts: 1, color: "bg-green-500" },
]

const doubtHistory = [
  { text: "Why do plants need CO₂ if they already have sunlight?", time: "3 days ago", type: "Analytical", mode: "Socratic" },
  { text: "What is the formula for photosynthesis?", time: "4 days ago", type: "Factual", mode: "Factual" },
  { text: "Does photosynthesis happen at night?", time: "5 days ago", type: "Factual", mode: "Socratic" },
  { text: "Why is my answer wrong for Q3?", time: "6 days ago", type: "Quiz-linked", mode: "Factual" },
]

const recentQuizzes = [
  { lesson: "Photosynthesis", date: "Nov 15", score: 38, bars: [true, false, false, true] },
  { lesson: "Cell Division", date: "Nov 12", score: 42, bars: [true, true, false, false] },
  { lesson: "Respiration", date: "Nov 8", score: 35, bars: [false, true, false, false] },
  { lesson: "Nutrition", date: "Nov 5", score: 29, bars: [false, false, true, false] },
]

export function StudentDetailView({ studentId, onBack }: StudentDetailViewProps) {
  const { language } = useApp()
  const [showNotifyToast, setShowNotifyToast] = useState(false)
  const [showSupportPlan, setShowSupportPlan] = useState(false)

  const student = atRiskStudents.find(s => s.id === studentId) || atRiskStudents[0]

  const scoreTimelineData = student.scoreHistory.map((score, i) => ({
    week: `W${i + 1}`,
    score,
  }))

  const handleNotifyParent = () => {
    setShowNotifyToast(true)
    setTimeout(() => setShowNotifyToast(false), 3000)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Teacher Dashboard
        </button>
        <p className="text-xs text-gray-500">Home &gt; Teacher Dashboard &gt; Student Detail</p>
      </div>

      {/* Student Header Card */}
      <div className="bg-[#0D1425] rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#00F5FF] flex items-center justify-center text-white font-bold text-xl">
              {student.initials}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-white">{student.name}</h2>
                <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                  🔴 At Risk
                </span>
              </div>
              <p className="text-gray-400 text-sm">{student.class}</p>
              <p className="text-gray-500 text-xs mt-1">Last active: {student.lastActive}</p>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-2xl font-bold text-red-400">{student.avgScore}%</p>
              <p className="text-xs text-gray-400">Avg Score</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">{student.doubtsAsked}</p>
              <p className="text-xs text-gray-400">Doubts Asked</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">{student.videosWatched}</p>
              <p className="text-xs text-gray-400">Videos Watched</p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1: Score Timeline */}
      <div className="bg-[#0D1425] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          {language === "en" ? "Score Timeline" : "स्कोर टाइमलाइन"}
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={scoreTimelineData}>
              <XAxis 
                dataKey="week" 
                stroke="#4B5563"
                fontSize={12}
              />
              <YAxis 
                stroke="#4B5563"
                fontSize={12}
                domain={[0, 100]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0D1425', 
                  border: '1px solid #1E293B',
                  borderRadius: '8px'
                }}
                labelStyle={{ color: '#fff' }}
              />
              <ReferenceLine 
                y={50} 
                stroke="#EF4444" 
                strokeDasharray="5 5"
                label={{ 
                  value: 'At-Risk Threshold', 
                  position: 'right',
                  fill: '#EF4444',
                  fontSize: 10
                }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#00F5FF"
                strokeWidth={2}
                dot={(props: { cx: number; cy: number; index: number; payload: { score: number }; key?: string }) => {
                  const { cx, cy, index, payload } = props
                  const isLastPoint = index === scoreTimelineData.length - 1
                  return (
                    <circle 
                      key={`dot-${index}`}
                      cx={cx} 
                      cy={cy} 
                      r={isLastPoint ? 6 : 4}
                      fill={payload.score < 50 ? "#EF4444" : "#00F5FF"}
                      stroke="none"
                      className={isLastPoint ? "animate-pulse" : ""}
                    />
                  )
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2: Weak Topics and Doubt History */}
      <div className="grid grid-cols-2 gap-6">
        {/* Weak Topics */}
        <div className="bg-[#0D1425] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            {language === "en" ? "Topics Needing Support" : "सहायता की आवश्यकता वाले विषय"}
          </h3>
          <div className="space-y-4">
            {weakTopics.map((topic) => (
              <div key={topic.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">{topic.name}</span>
                  <span className="text-xs text-gray-500">
                    {topic.quizzes} quizzes · {topic.doubts} doubt{topic.doubts !== 1 ? 's' : ''} asked
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-[#1A2035] rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full", topic.color)}
                      style={{ width: `${topic.strength}%` }}
                    />
                  </div>
                  <span className={cn(
                    "text-sm font-medium w-10 text-right",
                    topic.strength < 50 ? "text-red-400" : 
                    topic.strength < 70 ? "text-yellow-400" : 
                    "text-green-400"
                  )}>
                    {topic.strength}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Doubt History */}
        <div className="bg-[#0D1425] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            {language === "en" ? "Questions Asked (7 total)" : "पूछे गए प्रश्न (कुल 7)"}
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {doubtHistory.map((doubt, i) => (
              <div key={i} className="p-3 rounded-lg bg-[#1A2035]">
                <p className="text-sm text-gray-300 mb-2">&quot;{doubt.text}&quot;</p>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-500">{doubt.time}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#252B3B] text-gray-400">{doubt.type}</span>
                  <span className="text-gray-500">AI: {doubt.mode}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Recent Quiz Cards */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          {language === "en" ? "Recent Quiz Results" : "हाल के क्विज़ परिणाम"}
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {recentQuizzes.map((quiz, i) => (
            <div 
              key={i}
              className={cn(
                "flex-shrink-0 w-48 bg-[#0D1425] rounded-xl p-4",
                quiz.score < 35 && "border border-red-500/30 glow-red"
              )}
            >
              <p className="text-sm text-gray-300 mb-1">{quiz.lesson}</p>
              <p className="text-xs text-gray-500 mb-3">{quiz.date}</p>
              <p className={cn(
                "text-3xl font-bold mb-3",
                quiz.score < 40 ? "text-red-400" : quiz.score < 60 ? "text-yellow-400" : "text-green-400"
              )}>
                {quiz.score}%
              </p>
              <div className="flex items-center gap-1">
                {quiz.bars.map((correct, j) => (
                  <div 
                    key={j}
                    className={cn(
                      "flex-1 h-6 rounded",
                      correct ? "bg-green-500/30" : "bg-red-500/30",
                      j === 2 && "border-2 border-red-500"
                    )}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Q3 flagged</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex items-center gap-4">
        <button 
          onClick={handleNotifyParent}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] text-white font-medium hover:bg-[#7C3AED] transition-colors"
        >
          <Bell className="h-4 w-4" />
          {language === "en" ? "Notify Parent" : "अभिभावक को सूचित करें"}
        </button>
        <button 
          onClick={() => setShowSupportPlan(!showSupportPlan)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00F5FF] text-[#050A18] font-medium hover:opacity-90 transition-opacity"
        >
          <FileText className="h-4 w-4" />
          {language === "en" ? "Generate Support Plan" : "सहायता योजना बनाएं"}
        </button>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1E293B] text-gray-300 hover:border-gray-500 transition-colors ml-auto"
        >
          <ChevronLeft className="h-4 w-4" />
          {language === "en" ? "Back to Dashboard" : "डैशबोर्ड पर वापस जाएं"}
        </button>
      </div>

      {/* Support Plan Panel */}
      {showSupportPlan && (
        <div className="bg-[#0D1425] rounded-xl p-6 border border-[#00F5FF]/30 animate-fade-slide-in">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            🤖 AI-Generated Support Plan for {student.name}
          </h3>
          <div className="space-y-3 text-sm text-gray-300">
            <p>
              <span className="text-[#00F5FF]">1.</span> {student.name} should revisit the <strong>light reactions</strong> section. Recommend: watch the 4-minute recap clip and retry Q3.
            </p>
            <p>
              <span className="text-[#00F5FF]">2.</span> Consider pairing with a peer who scored 85%+ on this topic for collaborative learning.
            </p>
            <p>
              <span className="text-[#00F5FF]">3.</span> Schedule a 10-minute one-on-one to address the CO₂ misconception directly.
            </p>
          </div>
        </div>
      )}

      {/* Notify Toast */}
      {showNotifyToast && (
        <div className="fixed bottom-6 right-6 px-4 py-3 rounded-lg bg-green-500 text-white text-sm font-medium animate-fade-slide-in">
          ✓ Parent notification sent successfully
        </div>
      )}
    </div>
  )
}
