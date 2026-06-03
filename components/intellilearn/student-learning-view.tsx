"use client"

import { useState } from "react"
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, Maximize, 
  Hand, Headphones, Globe, Bookmark, Share2, Lightbulb,
  CheckCircle, X, ChevronRight, Send
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp, lessons, quizQuestions, lessonSummary, doubtConversations } from "./app-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { QuizResultsModal } from "./quiz-results-modal"
import type { Screen } from "@/app/page"

interface StudentLearningViewProps {
  lessonId: string | null
  onNavigate: (screen: Screen) => void
}

export function StudentLearningView({ lessonId, onNavigate }: StudentLearningViewProps) {
  const { language, setLanguage, audioOnly, setAudioOnly, gestureControl, setGestureControl } = useApp()
  const [isPlaying, setIsPlaying] = useState(false)
  const [ccEnabled, setCcEnabled] = useState(true)
  const [playbackSpeed, setPlaybackSpeed] = useState("1x")
  const [socraticMode, setSocraticMode] = useState(true)
  const [bloomsMode, setBloomsMode] = useState(true)
  const [gradeFilter, setGradeFilter] = useState("Class 6–8")
  const [answers, setAnswers] = useState<Record<number, number | null>>({})
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({})
  const [showEasierQuestion, setShowEasierQuestion] = useState<Record<number, boolean>>({})
  const [easierAnswers, setEasierAnswers] = useState<Record<number, number | null>>({})
  const [showQuizResults, setShowQuizResults] = useState(false)
  const [doubtInput, setDoubtInput] = useState("")

  const lesson = lessons.find(l => l.id === lessonId) || lessons[0]
  const questions = language === "en" ? quizQuestions.en : quizQuestions.hi
  const summary = language === "en" ? lessonSummary.en : lessonSummary.hi
  const conversations = language === "en" ? doubtConversations.en : doubtConversations.hi

  const handleAnswer = (questionId: number, optionIndex: number) => {
    const question = questions.find(q => q.id === questionId)
    if (!question || answers[questionId] !== undefined) return

    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }))
    if (optionIndex !== question.correct) {
      setShowExplanation(prev => ({ ...prev, [questionId]: true }))
    }
  }

  const handleTryEasier = (questionId: number) => {
    setShowEasierQuestion(prev => ({ ...prev, [questionId]: true }))
  }

  const handleEasierAnswer = (questionId: number, optionIndex: number) => {
    if (easierAnswers[questionId] !== undefined) return
    setEasierAnswers(prev => ({ ...prev, [questionId]: optionIndex }))
  }

  const correctCount = Object.entries(answers).filter(([qId, ans]) => {
    const q = questions.find(q => q.id === parseInt(qId))
    return q && ans === q.correct
  }).length

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-full">
        {/* Left Column - Video Player (62%) */}
        <div className="w-[62%] p-6 border-r border-[#1E293B]">
          {/* Video Player */}
          <div className="relative rounded-xl overflow-hidden bg-[#0D1425] border border-[#1E293B]">
            {audioOnly ? (
              /* Audio Only Mode */
              <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-[#0D1425] to-[#1A0533]">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-[#00F5FF] rounded-full"
                      style={{
                        height: `${Math.random() * 40 + 20}px`,
                        animation: `waveform ${0.5 + Math.random() * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.05}s`
                      }}
                    />
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {language === "en" ? lesson.title : lesson.titleHi}
                </h3>
                <span className="text-sm px-3 py-1 rounded-full bg-[#8B5CF6]/20 text-[#8B5CF6]">
                  {language === "en" ? lesson.subject : lesson.subjectHi}
                </span>
                <div className="mt-4 px-3 py-1.5 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                  ~80% less data
                </div>
              </div>
            ) : (
              /* Video Mode */
              <div className="aspect-video relative bg-gradient-to-br from-[#0D1425] to-[#1A0533]">
                {/* Mock video frame - Biology diagram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="300" height="200" viewBox="0 0 300 200" className="opacity-60">
                    {/* Leaf shape */}
                    <ellipse cx="150" cy="100" rx="80" ry="50" fill="#22C55E" opacity="0.7" />
                    <ellipse cx="150" cy="100" rx="60" ry="35" fill="#16A34A" opacity="0.8" />
                    {/* Sun */}
                    <circle cx="50" cy="40" r="25" fill="#FBBF24" />
                    {[...Array(8)].map((_, i) => (
                      <line
                        key={i}
                        x1="50"
                        y1="40"
                        x2={50 + Math.cos(i * Math.PI / 4) * 40}
                        y2={40 + Math.sin(i * Math.PI / 4) * 40}
                        stroke="#FBBF24"
                        strokeWidth="2"
                      />
                    ))}
                    {/* Arrows */}
                    <path d="M90 60 L130 85" stroke="#00F5FF" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <path d="M170 130 L200 160" stroke="#00F5FF" strokeWidth="2" />
                    {/* Labels */}
                    <text x="220" y="165" fill="#00F5FF" fontSize="12">O₂</text>
                    <text x="60" y="140" fill="#00F5FF" fontSize="12">H₂O</text>
                    <text x="85" y="50" fill="#FBBF24" fontSize="12">Sunlight</text>
                  </svg>
                </div>
                
                {/* Gesture Control Camera Preview */}
                {gestureControl && (
                  <div className="absolute bottom-20 left-4 w-20 h-15 rounded-lg overflow-hidden border-2 border-[#00F5FF] bg-[#0D1425]">
                    <div className="w-full h-full flex items-center justify-center">
                      <Hand className="h-8 w-8 text-[#00F5FF] opacity-50" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-1 py-0.5 text-[8px] text-white text-center">
                      👍 Play · ✌️ Pause · 🤘 Doubt
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Progress Bar */}
            <div className="relative h-1 bg-[#1A2035] group cursor-pointer">
              <div className="h-full w-[45%] bg-[#00F5FF]" />
              <div className="absolute top-1/2 left-[45%] -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -top-8 left-[45%] -translate-x-1/2 px-2 py-1 rounded bg-[#0D1425] text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                6:28 / 14:32
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between p-3 bg-[#080E1E]">
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <SkipBack className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-3 rounded-full bg-[#00F5FF] text-[#050A18] hover:bg-[#00F5FF]/90 transition-colors"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                </button>
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-gray-400" />
                  <div className="w-20 h-1 bg-[#1A2035] rounded-full">
                    <div className="w-3/4 h-full bg-white rounded-full" />
                  </div>
                </div>

                {/* Speed Selector */}
                <div className="flex items-center gap-1">
                  {["0.75x", "1x", "1.25x", "1.5x"].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => setPlaybackSpeed(speed)}
                      className={cn(
                        "px-2 py-1 rounded text-xs font-medium transition-colors",
                        playbackSpeed === speed
                          ? "bg-[#00F5FF] text-[#050A18]"
                          : "text-gray-400 hover:text-white"
                      )}
                    >
                      {speed}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCcEnabled(!ccEnabled)}
                  className={cn(
                    "px-2 py-1 rounded text-xs font-medium transition-all",
                    ccEnabled ? "bg-[#00F5FF] text-[#050A18] glow-cyan" : "text-gray-400 hover:text-white"
                  )}
                >
                  CC
                </button>

                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Caption Bar */}
            {ccEnabled && !audioOnly && (
              <div className="absolute bottom-16 left-4 right-4 px-4 py-2 rounded-lg bg-black/70 backdrop-blur-sm">
                <p className="text-white text-sm text-center">
                  {language === "en" 
                    ? "Chlorophyll in the leaves absorbs sunlight to begin the photosynthesis process."
                    : "पत्तियों में क्लोरोफिल सूर्य के प्रकाश को अवशोषित करता है ताकि प्रकाश संश्लेषण प्रक्रिया शुरू हो सके।"}
                </p>
              </div>
            )}
          </div>

          {/* Feature Toggles */}
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => setGestureControl(!gestureControl)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                gestureControl
                  ? "bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]"
                  : "bg-[#0D1425] text-gray-400 border border-[#1E293B] hover:border-gray-500"
              )}
            >
              <Hand className="h-4 w-4" />
              Gesture Control {gestureControl ? "ON" : "OFF"}
            </button>

            <button
              onClick={() => setAudioOnly(!audioOnly)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                audioOnly
                  ? "bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]"
                  : "bg-[#0D1425] text-gray-400 border border-[#1E293B] hover:border-gray-500"
              )}
            >
              <Headphones className="h-4 w-4" />
              Audio Only {audioOnly ? "ON" : "OFF"}
            </button>

            <button
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                "bg-[#0D1425] text-gray-400 border border-[#1E293B] hover:border-gray-500"
              )}
            >
              <Globe className="h-4 w-4" />
              {language === "en" ? "EN" : "हिंदी"}
            </button>
          </div>

          {/* Video Metadata */}
          <div className="mt-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">
                {language === "en" ? lesson.title : lesson.titleHi}
              </h2>
              <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                <span>{lesson.teacher}</span>
                <span>•</span>
                <span>{lesson.uploadDate}</span>
                <span>•</span>
                <span>{lesson.views.toLocaleString()} views</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg bg-[#0D1425] text-gray-400 hover:text-white transition-colors">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="p-2 rounded-lg bg-[#0D1425] text-gray-400 hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - AI Panel (38%) */}
        <div className="w-[38%] flex flex-col">
          <Tabs defaultValue="summary" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3 bg-[#080E1E] border-b border-[#1E293B] rounded-none h-12">
              <TabsTrigger 
                value="summary" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#00F5FF] data-[state=active]:text-[#00F5FF] rounded-none"
              >
                📋 Summary
              </TabsTrigger>
              <TabsTrigger 
                value="quiz"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#00F5FF] data-[state=active]:text-[#00F5FF] rounded-none"
              >
                🧠 Quiz
              </TabsTrigger>
              <TabsTrigger 
                value="doubt"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#00F5FF] data-[state=active]:text-[#00F5FF] rounded-none"
              >
                💬 Ask a Doubt
              </TabsTrigger>
            </TabsList>

            {/* Summary Tab */}
            <TabsContent value="summary" className="flex-1 overflow-y-auto p-4 m-0">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {language === "en" ? "AI Summary" : "AI सारांश"}
                  </h3>
                  <div className="space-y-3">
                    {summary.points.map((point, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="text-[#00F5FF]">•</span>
                        <p className="text-gray-300">
                          <span className="font-semibold text-white">{point.lead}:</span>{" "}
                          {point.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-2">
                    {language === "en" ? "Key Terms" : "मुख्य शब्द"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {summary.keyTerms.map((term) => (
                      <Tooltip key={term.term}>
                        <TooltipTrigger asChild>
                          <span className="px-3 py-1 rounded-full bg-[#1A2035] text-sm text-gray-300 cursor-pointer hover:bg-[#252B3B] transition-colors">
                            {term.term}
                          </span>
                        </TooltipTrigger>
                        <TooltipContent className="bg-[#0D1425] text-white border-[#1E293B] max-w-xs">
                          {term.definition}
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-400 mb-2">
                    🌍 {language === "en" ? "Real World Connection" : "वास्तविक दुनिया से संबंध"}
                  </h4>
                  <p className="text-sm text-gray-300">{summary.realWorld}</p>
                </div>
              </div>
            </TabsContent>

            {/* Quiz Tab */}
            <TabsContent value="quiz" className="flex-1 flex flex-col m-0">
              {/* Quiz Controls */}
              <div className="flex items-center justify-between p-4 border-b border-[#1E293B]">
                <div className="flex items-center gap-1">
                  {["Class 1–5", "Class 6–8", "Class 9–10"].map((grade) => (
                    <button
                      key={grade}
                      onClick={() => setGradeFilter(grade)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-medium rounded-lg transition-colors",
                        gradeFilter === grade
                          ? "bg-[#8B5CF6] text-white"
                          : "bg-[#1A2035] text-gray-400 hover:text-white"
                      )}
                    >
                      {grade}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">Bloom&apos;s Taxonomy</span>
                  <Switch 
                    checked={bloomsMode} 
                    onCheckedChange={setBloomsMode}
                    className="data-[state=checked]:bg-[#8B5CF6]"
                  />
                </div>
              </div>

              {/* Questions */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {questions.map((question) => {
                  const userAnswer = answers[question.id]
                  const isCorrect = userAnswer === question.correct
                  const isAnswered = userAnswer !== undefined

                  return (
                    <div key={question.id} className="bg-[#0D1425] rounded-xl p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <span className="text-sm font-semibold text-gray-400">Q{question.id}</span>
                        {bloomsMode && (
                          <span className={cn("px-2 py-0.5 rounded text-xs text-white", question.levelColor)}>
                            {question.level}
                          </span>
                        )}
                      </div>
                      <p className="text-white font-medium mb-4">{question.question}</p>
                      
                      <div className="space-y-2">
                        {question.options.map((option, i) => {
                          const isSelected = userAnswer === i
                          const isCorrectOption = i === question.correct
                          
                          return (
                            <button
                              key={i}
                              onClick={() => handleAnswer(question.id, i)}
                              disabled={isAnswered}
                              className={cn(
                                "w-full p-3 rounded-lg text-left text-sm transition-all border",
                                !isAnswered && "bg-[#1A2035] border-[#1E293B] text-gray-300 hover:border-[#00F5FF]",
                                isAnswered && isSelected && isCorrect && "bg-green-500/20 border-green-500 text-green-400",
                                isAnswered && isSelected && !isCorrect && "bg-red-500/20 border-red-500 text-red-400",
                                isAnswered && !isSelected && isCorrectOption && "bg-green-500/10 border-green-500/50 text-green-400"
                              )}
                            >
                              <div className="flex items-center gap-2">
                                {isAnswered && isSelected && isCorrect && <CheckCircle className="h-4 w-4 text-green-400" />}
                                {isAnswered && isSelected && !isCorrect && <X className="h-4 w-4 text-red-400" />}
                                <span>{option}</span>
                              </div>
                            </button>
                          )
                        })}
                      </div>

                      {/* Explanation Drawer */}
                      {showExplanation[question.id] && (
                        <div className="mt-4 p-3 rounded-lg bg-[#1A2035] border-l-2 border-[#00F5FF] animate-fade-slide-in">
                          <div className="flex items-start gap-2">
                            <Lightbulb className="h-4 w-4 text-amber-400 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm text-gray-300">{question.explanation}</p>
                              {!showEasierQuestion[question.id] && question.easierQuestion && (
                                <button 
                                  onClick={() => handleTryEasier(question.id)}
                                  className="mt-2 text-xs text-[#00F5FF] flex items-center gap-1 hover:underline"
                                >
                                  Try an easier version <ChevronRight className="h-3 w-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Easier Question */}
                      {showEasierQuestion[question.id] && question.easierQuestion && (
                        <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-[#0D1425] to-[#1A0533] border border-[#8B5CF6]/30 animate-fade-slide-in">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6]">
                              {language === "en" ? "Easier Version" : "आसान संस्करण"}
                            </span>
                          </div>
                          <p className="text-white font-medium mb-3">{question.easierQuestion.question}</p>
                          
                          {/* Hint */}
                          <div className="mb-3 p-2 rounded bg-amber-500/10 border border-amber-500/20">
                            <p className="text-xs text-amber-400">
                              💡 {language === "en" ? "Hint" : "संकेत"}: {question.easierQuestion.hint}
                            </p>
                          </div>

                          <div className="space-y-2">
                            {question.easierQuestion.options.map((option, i) => {
                              const easierAnswer = easierAnswers[question.id]
                              const isEasierAnswered = easierAnswer !== undefined
                              const isEasierSelected = easierAnswer === i
                              const isEasierCorrect = i === question.easierQuestion!.correct

                              return (
                                <button
                                  key={i}
                                  onClick={() => handleEasierAnswer(question.id, i)}
                                  disabled={isEasierAnswered}
                                  className={cn(
                                    "w-full p-3 rounded-lg text-left text-sm transition-all border",
                                    !isEasierAnswered && "bg-[#1A2035] border-[#1E293B] text-gray-300 hover:border-[#8B5CF6]",
                                    isEasierAnswered && isEasierSelected && isEasierCorrect && "bg-green-500/20 border-green-500 text-green-400",
                                    isEasierAnswered && isEasierSelected && !isEasierCorrect && "bg-red-500/20 border-red-500 text-red-400",
                                    isEasierAnswered && !isEasierSelected && isEasierCorrect && "bg-green-500/10 border-green-500/50 text-green-400"
                                  )}
                                >
                                  <div className="flex items-center gap-2">
                                    {isEasierAnswered && isEasierSelected && isEasierCorrect && <CheckCircle className="h-4 w-4 text-green-400" />}
                                    {isEasierAnswered && isEasierSelected && !isEasierCorrect && <X className="h-4 w-4 text-red-400" />}
                                    <span>{option}</span>
                                  </div>
                                </button>
                              )
                            })}
                          </div>

                          {/* Success message when correct */}
                          {easierAnswers[question.id] === question.easierQuestion.correct && (
                            <div className="mt-3 p-2 rounded bg-green-500/10 border border-green-500/30">
                              <p className="text-xs text-green-400">
                                {language === "en" ? "Great job! You got it right this time!" : "बहुत बढ़िया! इस बार आपने सही जवाब दिया!"}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Submit Button */}
              <div className="p-4 border-t border-[#1E293B]">
                <button
                  onClick={() => setShowQuizResults(true)}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#00D4E0] text-[#050A18] font-semibold hover:opacity-90 transition-opacity"
                >
                  {language === "en" ? "Submit Quiz" : "क्विज़ जमा करें"}
                </button>
              </div>
            </TabsContent>

            {/* Doubt Tab */}
            <TabsContent value="doubt" className="flex-1 flex flex-col m-0">
              {/* Conversation Thread */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {conversations.map((msg, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex",
                      msg.type === "student" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] p-3 rounded-xl",
                        msg.type === "student"
                          ? "bg-[#8B5CF6] text-white"
                          : "bg-[#0D1425] border-l-2 border-[#00F5FF] text-gray-300"
                      )}
                    >
                      <p className="text-sm">{msg.message}</p>
                      {msg.type === "ai" && "mode" in msg && (
                        <span className="inline-block mt-2 px-2 py-0.5 rounded text-xs bg-[#1A2035] text-gray-400">
                          {msg.mode === "Socratic" || msg.mode === "सुकराती" ? "🧠" : "📖"} {msg.mode} Mode
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-[#1E293B]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-gray-400">Socratic Mode</span>
                  <Switch 
                    checked={socraticMode} 
                    onCheckedChange={setSocraticMode}
                    className="data-[state=checked]:bg-[#00F5FF]"
                  />
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="text-xs text-gray-500 cursor-help">ⓘ</span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-[#0D1425] text-white border-[#1E293B] max-w-xs">
                      ON = AI guides you to the answer. OFF = AI tells you directly.
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={doubtInput}
                    onChange={(e) => setDoubtInput(e.target.value)}
                    placeholder={language === "en" ? "Ask anything about this lesson…" : "इस पाठ के बारे में कुछ भी पूछें…"}
                    className="flex-1 h-10 px-4 rounded-lg bg-[#1A2035] border border-[#1E293B] text-white placeholder:text-gray-500 focus:outline-none focus:border-[#00F5FF]"
                  />
                  <button className="h-10 w-10 flex items-center justify-center rounded-lg bg-[#00F5FF] text-[#050A18]">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Quiz Results Modal */}
        <QuizResultsModal 
          isOpen={showQuizResults}
          onClose={() => setShowQuizResults(false)}
          score={correctCount}
          total={questions.length}
          answers={answers}
          questions={questions}
          onViewReport={() => {
            setShowQuizResults(false)
            onNavigate("teacher-dashboard")
          }}
        />
      </div>
    </TooltipProvider>
  )
}
