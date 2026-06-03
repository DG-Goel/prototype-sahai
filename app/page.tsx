"use client"

import { useState } from "react"
import { Sidebar } from "@/components/intellilearn/sidebar"
import { Navbar } from "@/components/intellilearn/navbar"
import { VideoLibrary } from "@/components/intellilearn/video-library"
import { StudentLearningView } from "@/components/intellilearn/student-learning-view"
import { TeacherDashboard } from "@/components/intellilearn/teacher-dashboard"
import { StudentDetailView } from "@/components/intellilearn/student-detail-view"
import { AppProvider } from "@/components/intellilearn/app-context"

export type Screen = "home" | "lesson" | "teacher-dashboard" | "student-detail"

export default function IntelliLearnApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)

  const navigateTo = (screen: Screen, data?: { lessonId?: string; studentId?: string }) => {
    if (data?.lessonId) setSelectedLesson(data.lessonId)
    if (data?.studentId) setSelectedStudent(data.studentId)
    setCurrentScreen(screen)
  }

  return (
    <AppProvider>
      <div className="flex h-screen w-full bg-[#050A18]">
        {/* Left Sidebar */}
        <Sidebar currentScreen={currentScreen} onNavigate={navigateTo} />
        
        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Top Navbar */}
          <Navbar onNavigate={navigateTo} currentScreen={currentScreen} />
          
          {/* Screen Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="animate-fade-slide-in">
              {currentScreen === "home" && (
                <VideoLibrary onSelectLesson={(id) => navigateTo("lesson", { lessonId: id })} />
              )}
              {currentScreen === "lesson" && (
                <StudentLearningView 
                  lessonId={selectedLesson}
                  onNavigate={navigateTo}
                />
              )}
              {currentScreen === "teacher-dashboard" && (
                <TeacherDashboard 
                  onViewStudent={(id) => navigateTo("student-detail", { studentId: id })}
                />
              )}
              {currentScreen === "student-detail" && (
                <StudentDetailView 
                  studentId={selectedStudent}
                  onBack={() => navigateTo("teacher-dashboard")}
                />
              )}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  )
}
