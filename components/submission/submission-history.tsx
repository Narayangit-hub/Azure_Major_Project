"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Calendar, FileText, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Submission {
  id: string
  userId: string
  subject: string
  description: string
  fileName: string
  fileSize: string
  submittedAt: string
  status: string
}

interface SubmissionHistoryProps {
  userId: string
}

export function SubmissionHistory({ userId }: SubmissionHistoryProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load submissions from localStorage
    const allSubmissions = JSON.parse(localStorage.getItem("submissions") || "[]")
    const userSubmissions = allSubmissions.filter((sub: Submission) => sub.userId === userId)
    setSubmissions(
      userSubmissions.sort(
        (a: Submission, b: Submission) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
      ),
    )
    setIsLoading(false)
  }, [userId])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this submission?")) {
      const allSubmissions = JSON.parse(localStorage.getItem("submissions") || "[]")
      const updated = allSubmissions.filter((sub: Submission) => sub.id !== id)
      localStorage.setItem("submissions", JSON.stringify(updated))
      setSubmissions(submissions.filter((sub) => sub.id !== id))
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (isLoading) {
    return (
      <Card className="w-full p-8 bg-white shadow-lg">
        <p className="text-center text-muted-foreground">Loading submissions...</p>
      </Card>
    )
  }

  if (submissions.length === 0) {
    return (
      <Card className="w-full p-12 bg-white shadow-lg text-center">
        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
        <h3 className="text-lg font-semibold text-foreground mb-2">No Submissions Yet</h3>
        <p className="text-muted-foreground">Upload your first assignment to get started</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Submission History</h2>
        <p className="text-sm text-muted-foreground mt-1">Total submissions: {submissions.length}</p>
      </div>

      {submissions.map((submission) => (
        <Card key={submission.id} className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">{submission.subject}</h3>
              </div>

              <p className="text-sm text-muted-foreground mb-3">{submission.description}</p>

              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(submission.submittedAt)}
                </div>
                <div className="bg-muted px-2 py-1 rounded text-foreground font-medium">{submission.fileName}</div>
                <div className="bg-muted px-2 py-1 rounded text-foreground font-medium">{submission.fileSize}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-200">
                {submission.status}
              </span>
              <Button
                onClick={() => handleDelete(submission.id)}
                variant="ghost"
                size="sm"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
