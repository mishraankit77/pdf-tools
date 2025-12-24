"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scissors } from "lucide-react"

export default function SplitVideoPage() {
  const [file, setFile] = useState<File | null>(null)
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.type.startsWith("video/")) {
      setFile(selectedFile)
      setError("")
    } else {
      setError("Please select a valid video file")
      setFile(null)
    }
  }

  const handleSplit = async () => {
    if (!file) {
      setError("Please select a video file")
      return
    }

    if (!startTime || !endTime) {
      setError("Please specify both start and end times")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("startTime", startTime)
      formData.append("endTime", endTime)

      const response = await fetch("/api/tools/split-video", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Split failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `split_${file.name}`
      a.click()

      saveToHistory("Split Video", file.name, file.size)
    } catch (err) {
      setError("Failed to split video. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const saveToHistory = (tool: string, fileName: string, fileSize: number) => {
    const history = JSON.parse(localStorage.getItem("processingHistory") || "[]")
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}")

    if (user.id) {
      history.push({
        id: Date.now(),
        userId: user.id,
        tool,
        fileName,
        fileSize,
        timestamp: new Date().toISOString(),
        status: "completed",
      })
      localStorage.setItem("processingHistory", JSON.stringify(history))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-fuchsia-500">
              <Scissors className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Split Video</h1>
          </div>
          <p className="text-muted-foreground">Extract a segment from your video</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Video</CardTitle>
            <CardDescription>Choose a video file to split</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
              <input type="file" accept="video/*" onChange={handleFileChange} className="hidden" id="video-input" />
              <label htmlFor="video-input" className="cursor-pointer">
                <div className="space-y-2">
                  <p className="text-lg font-medium">Click to select or drag and drop</p>
                  <p className="text-sm text-muted-foreground">{file ? file.name : "No video selected"}</p>
                </div>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Start Time (MM:SS)</label>
                <input
                  type="text"
                  placeholder="00:00"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">End Time (MM:SS)</label>
                <input
                  type="text"
                  placeholder="01:30"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
              </div>
            </div>

            {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button
              onClick={handleSplit}
              disabled={!file || loading}
              size="lg"
              className="w-full bg-fuchsia-500 hover:bg-fuchsia-600"
            >
              {loading ? "Splitting..." : "Split Video"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
