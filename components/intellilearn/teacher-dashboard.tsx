"use client"

import { useState } from "react"
import { 
  Users, BarChart3, MessageCircle, AlertTriangle, RefreshCw,
  ChevronDown, Download, TrendingUp, TrendingDown, Upload, Eye,
  CloudUpload, Mic, FileText, Brain
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp, atRiskStudents } from "./app-context"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

interface TeacherDashboardProps {
  onViewStudent: (studentId: string) => void
}

const trendData = [
  { week: "W1", photosynthesis: 45, cellDivision: 30 },
  { week: "W2", photosynthesis: 50, cellDivision: 33 },
  { week: "W3", photosynthesis: 55, cellDivision: 38 },
  { week: "W4", photosynthesis: 58, cellDivision: 42 },
  { week: "W5", photosynthesis: 61, cellDivision: 46 },
  { week: "W6", photosynthesis: 65, cellDivision: 50 },
  { week: "W7", photosynthesis: 68, cellDivision: 53 },
  { week: "W8", photosynthesis: 62, cellDivision: 55 },
]

const questionPerformance = [
  { id: 1, question: "What is photosynthesis?", percentage: 88, level: "Remember", status: "Strong ✓" },
  { id: 2, question: "What are the inputs of photosynthesis?", percentage: 51, level: "Understand", status: "Moderate" },
  { id: 3, question: "What happens if CO₂ is removed?", percentage: 31, level: "Apply", status: "⚠️ Very Weak — Re-teach" },
  { id: 4, question: "Where does photosynthesis occur?", percentage: 79, level: "Remember", status: "Strong ✓" },
]

export function TeacherDashboard({ onViewStudent }: TeacherDashboardProps) {
  const { language } = useApp()
  const [showToast, setShowToast] = useState(false)
  const [uploadStep, setUploadStep] = useState(0)

  const handleExport = () => {
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleUpload = () => {
    setUploadStep(2)
    setTimeout(() => setUploadStep(0), 3000)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">Home &gt; Teacher Dashboard</p>
          <h1 className="text-2xl font-bold text-white mt-1">
            {language === "en" ? "Good morning, Mrs. Sharma 👋" : "सुप्रभात, श्रीमती शर्मा 👋"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1425] border border-[#1E293B] text-gray-300 hover:border-gray-500">
            Science Ch.4 — Photosynthesis
            <ChevronDown className="h-4 w-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1425] border border-[#1E293B] text-gray-300 hover:border-gray-500">
            This Week
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stat Cards Row */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          iconColor="text-[#00F5FF]"
          value="34"
          label={language === "en" ? "Active Students" : "सक्रिय छात्र"}
          subtext="↑ 3 from last lesson"
          subtextColor="text-green-400"
        />
        <StatCard
          icon={BarChart3}
          iconColor="text-[#8B5CF6]"
          value="62%"
          label={language === "en" ? "Avg Score" : "औसत स्कोर"}
          subtext="↓ 8pts from last week"
          subtextColor="text-red-400"
        />
        <StatCard
          icon={MessageCircle}
          iconColor="text-amber-400"
          value="18"
          label={language === "en" ? "Doubts Asked" : "पूछे गए सवाल"}
          subtext="Top topic: Light reactions"
          subtextColor="text-gray-400"
        />
        <StatCard
          icon={AlertTriangle}
          iconColor="text-red-400"
          value="5"
          label={language === "en" ? "At-Risk ⚠️" : "जोखिम में ⚠️"}
          subtext="Needs immediate attention"
          subtextColor="text-red-400"
          isAlert
        />
      </div>

      {/* Row 2 - Heatmap and AI Debrief */}
      <div className="grid grid-cols-5 gap-6">
        {/* Question Performance Heatmap */}
        <div className="col-span-3 bg-[#0D1425] rounded-xl p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white">
              {language === "en" ? "Per-Question Class Performance" : "प्रश्न-वार कक्षा प्रदर्शन"}
            </h3>
            <p className="text-sm text-gray-400">
              {language === "en" ? "Questions below 50% need re-teaching." : "50% से नीचे के प्रश्नों को फिर से पढ़ाने की जरूरत है।"}
            </p>
          </div>
          <div className="space-y-4">
            {questionPerformance.map((q) => (
              <div key={q.id} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Q{q.id} &quot;{q.question}&quot;</span>
                  <span className="text-xs text-gray-500">Bloom&apos;s: {q.level}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-3 bg-[#1A2035] rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all",
                        q.percentage >= 70 ? "bg-green-500" : 
                        q.percentage >= 50 ? "bg-yellow-500" : 
                        "bg-red-500 glow-red"
                      )}
                      style={{ width: `${q.percentage}%` }}
                    />
                  </div>
                  <span className={cn(
                    "text-sm font-medium w-12",
                    q.percentage >= 70 ? "text-green-400" : 
                    q.percentage >= 50 ? "text-yellow-400" : 
                    "text-red-400"
                  )}>
                    {q.percentage}%
                  </span>
                  <span className={cn(
                    "text-xs w-36 text-right",
                    q.percentage < 50 ? "text-red-400" : "text-green-400"
                  )}>
                    {q.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Teaching Coach */}
        <div className="col-span-2 bg-[#0D1425] rounded-xl p-6 border border-[#8B5CF6]/30">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">🤖</span>
            <h3 className="text-lg font-semibold text-white">AI Teaching Coach</h3>
          </div>
          <div className="space-y-4 text-sm text-gray-300">
            <p>
              <span className="text-amber-400">📌</span> {language === "en" 
                ? "Students struggled most with: Effect of CO₂ removal on photosynthesis" 
                : "छात्रों को सबसे ज्यादा कठिनाई: प्रकाश संश्लेषण पर CO₂ हटाने का प्रभाव"}
            </p>
            <p>
              <span className="text-amber-400">💡</span> {language === "en"
                ? "Common misconception: Students think oxygen is an input, not an output"
                : "आम गलतफहमी: छात्र सोचते हैं कि ऑक्सीजन एक इनपुट है, आउटपुट नहीं"}
            </p>
            <p>
              <span className="text-amber-400">📅</span> {language === "en"
                ? "Suggestion for tomorrow: Open class with a quick analogy — 'What if you took away the ingredients while cooking?'"
                : "कल के लिए सुझाव: कक्षा को एक त्वरित उपमा के साथ खोलें — 'क्या होगा अगर आप खाना बनाते समय सामग्री हटा दें?'"}
            </p>
          </div>
          <button className="mt-4 flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1E293B] text-gray-400 text-sm hover:border-gray-500 transition-colors">
            <RefreshCw className="h-3 w-3" />
            Regenerate Debrief
          </button>
        </div>
      </div>

      {/* Row 3 - Trend Chart and At-Risk Students */}
      <div className="grid grid-cols-5 gap-6">
        {/* Performance Trend Chart */}
        <div className="col-span-3 bg-[#0D1425] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            {language === "en" ? "8-Week Score Trend by Topic" : "विषय के अनुसार 8-सप्ताह स्कोर रुझान"}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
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
                <Line 
                  type="monotone" 
                  dataKey="photosynthesis" 
                  stroke="#00F5FF" 
                  strokeWidth={2}
                  dot={{ fill: '#00F5FF', strokeWidth: 0 }}
                  name="Photosynthesis"
                />
                <Line 
                  type="monotone" 
                  dataKey="cellDivision" 
                  stroke="#8B5CF6" 
                  strokeWidth={2}
                  dot={{ fill: '#8B5CF6', strokeWidth: 0 }}
                  name="Cell Division"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#00F5FF]" />
              <span className="text-gray-300">Photosynthesis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#8B5CF6]" />
              <span className="text-gray-300">Cell Division</span>
            </div>
          </div>
        </div>

        {/* At-Risk Students */}
        <div className="col-span-2 bg-[#0D1425] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              {language === "en" ? "At-Risk Students" : "जोखिम में छात्र"}
              <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs">5</span>
            </h3>
          </div>
          <div className="space-y-3">
            {atRiskStudents.map((student) => (
              <div 
                key={student.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-[#1A2035] hover:bg-[#252B3B] transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#00F5FF] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {student.initials}
                </div>
                <div className="w-28 flex-shrink-0">
                  <p className="text-sm font-medium text-white">{student.name}</p>
                  <p className="text-xs text-gray-400">{student.class}</p>
                </div>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0",
                  student.reason.includes("🔴") ? "bg-red-500/20 text-red-400" : "bg-yellow-500/20 text-yellow-400"
                )}>
                  {student.reason}
                </span>
                <div className="flex items-center gap-2 ml-auto">
                  <Sparkline data={student.sparkline} />
                  <button 
                    onClick={() => onViewStudent(student.id)}
                    className="flex items-center gap-1 px-2 py-1 rounded text-xs text-[#00F5FF] hover:bg-[#00F5FF]/10 transition-colors"
                  >
                    <Eye className="h-3 w-3" />
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <p className="text-xs text-blue-400">
              💬 {language === "en" 
                ? "Tip: Use the student detail view to prepare for parent-teacher meetings."
                : "सुझाव: अभिभावक-शिक्षक बैठकों क�� तैयारी के लिए छात्र विवरण दृश्य का उपयोग करें।"}
            </p>
          </div>
        </div>
      </div>

      {/* Row 4 - Upload Zone */}
      <div 
        onClick={handleUpload}
        className="relative bg-[#0D1425] rounded-xl p-8 border-2 border-dashed border-[#8B5CF6]/30 hover:border-[#8B5CF6]/60 transition-colors cursor-pointer group"
      >
        <div className="flex flex-col items-center text-center">
          <CloudUpload className="h-12 w-12 text-[#8B5CF6] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-semibold text-white mb-1">
            {language === "en" ? "Upload Your Own Lecture Video" : "अपना खुद का व्याख्यान वीडियो अपलोड करें"}
          </h3>
          <p className="text-sm text-gray-400">
            Drag & drop or click to browse · MP4, MOV, AVI · Max 500MB
          </p>
        </div>

        {/* Processing Pipeline */}
        <div className="flex items-center justify-center gap-4 mt-6">
          {[
            { icon: Upload, label: "Upload" },
            { icon: Mic, label: "Transcribe" },
            { icon: FileText, label: "Generate Notes" },
            { icon: Brain, label: "Quiz Ready" },
          ].map((step, i) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all",
                uploadStep > 0 && i === 1 
                  ? "bg-[#00F5FF] text-[#050A18] animate-pulse" 
                  : "bg-[#1A2035] text-gray-400"
              )}>
                <step.icon className="h-3 w-3" />
                {step.label}
              </div>
              {i < 3 && <span className="text-gray-600">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1E293B] text-gray-300 hover:border-gray-500 transition-colors"
        >
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 px-4 py-3 rounded-lg bg-green-500 text-white text-sm font-medium animate-fade-slide-in">
          ✓ Report exported for Principal review
        </div>
      )}
    </div>
  )
}

function StatCard({ 
  icon: Icon, 
  iconColor, 
  value, 
  label, 
  subtext, 
  subtextColor,
  isAlert 
}: {
  icon: React.ElementType
  iconColor: string
  value: string
  label: string
  subtext: string
  subtextColor: string
  isAlert?: boolean
}) {
  return (
    <div className={cn(
      "bg-[#0D1425] rounded-xl p-5 hover:scale-[1.02] transition-transform cursor-pointer",
      isAlert && "border border-red-500/30 glow-red"
    )}>
      <div className="flex items-center gap-3 mb-3">
        <div className={cn("p-2 rounded-lg bg-[#1A2035]", iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
      <p className={cn("text-xs mt-1", subtextColor)}>{subtext}</p>
    </div>
  )
}

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  
  return (
    <svg width="50" height="20" className="flex-shrink-0">
      <polyline
        fill="none"
        stroke="#EF4444"
        strokeWidth="1.5"
        points={data.map((v, i) => 
          `${(i / (data.length - 1)) * 46 + 2},${18 - ((v - min) / range) * 14}`
        ).join(' ')}
      />
    </svg>
  )
}
