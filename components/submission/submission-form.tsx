"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, AlertCircle } from "lucide-react"

interface SubmissionFormProps {
  userId: string
}

export function SubmissionForm({ userId }: SubmissionFormProps) {
  const [subject, setSubject] = useState("")
  const [description, setDescription] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [fileName, setFileName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setFileName(selectedFile.name)
      setError("")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!subject.trim()) {
      setError("Please enter a subject")
      return
    }

    if (!description.trim()) {
      setError("Please enter a description")
      return
    }

    if (!file) {
      setError("Please select a file to upload")
      return
    }

    setIsSubmitting(true)

    // Simulate file upload and store submission
    setTimeout(() => {
      const submissions = JSON.parse(localStorage.getItem("submissions") || "[]")
      const newSubmission = {
        id: Date.now().toString(),
        userId,
        subject,
        description,
        fileName,
        fileSize: `${(file.size / 1024).toFixed(2)} KB`,
        submittedAt: new Date().toISOString(),
        status: "submitted",
      }

      submissions.push(newSubmission)
      localStorage.setItem("submissions", JSON.stringify(submissions))

      setSuccess(true)
      setSubject("")
      setDescription("")
      setFile(null)
      setFileName("")

      setTimeout(() => {
        setSuccess(false)
      }, 3000)

      setIsSubmitting(false)
    }, 500)
  }

  return (
    <Card className="w-full p-8 bg-white shadow-lg">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Submit Assignment</h2>
          <p className="text-sm text-muted-foreground mt-1">Upload your assignment files and provide details</p>
        </div>

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-700 font-medium">Assignment submitted successfully!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium text-foreground">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              placeholder="e.g., Mathematics Assignment 5"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium text-foreground">
              Description
            </label>
            <textarea
              id="description"
              placeholder="Provide any additional details about your assignment..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="file" className="text-sm font-medium text-foreground">
              Attachment
            </label>
            <div className="relative">
              <input
                id="file"
                type="file"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept="*"
              />
              <div className="border-2 border-dashed border-input hover:border-primary/50 rounded-lg p-6 text-center transition-colors cursor-pointer bg-muted/30">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">Any file type is allowed</p>
                {fileName && <p className="text-sm text-primary font-medium mt-3">{fileName}</p>}
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isSubmitting ? "Submitting..." : "Submit Assignment"}
            </Button>
          </div>
        </form>
      </div>
    </Card>
  )
}
