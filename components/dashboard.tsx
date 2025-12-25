"use client"

import { useState } from "react"
import { SubmissionForm } from "./submission/submission-form"
import { SubmissionHistory } from "./submission/submission-history"
import { LogOut, Upload, History } from "lucide-react"
import { Button } from "./ui/button"

interface DashboardProps {
  user: { id: string; email: string }
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"submit" | "history">("submit")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Assignment Portal</h1>
            <p className="text-sm text-muted-foreground">Welcome, {user.email}</p>
          </div>
          <Button onClick={onLogout} variant="outline" className="flex items-center gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab("submit")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "submit" ? "bg-primary text-primary-foreground" : "bg-white text-foreground hover:bg-muted"
            }`}
          >
            <Upload className="h-4 w-4" />
            Submit Assignment
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "history" ? "bg-primary text-primary-foreground" : "bg-white text-foreground hover:bg-muted"
            }`}
          >
            <History className="h-4 w-4" />
            Submission History
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "submit" && <SubmissionForm userId={user.id} />}
        {activeTab === "history" && <SubmissionHistory userId={user.id} />}
      </main>
    </div>
  )
}
