"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Minimize2 } from "lucide-react"

export default function CompressVideoPage() {
  const [file, setFile] = useState<File | null>(null)
  const [quality, setQuality] = useState("medium")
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

  const handleCompress = async () => {
    if (!file) {
      setError("Please select a video file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("quality", quality)

      const response = await fetch("/api/tools/compress-video", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Compression failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `compressed_${file.name}`
      a.click()

      saveToHistory("Compress Video", file.name, file.size)
    } catch (err) {
      setError("Failed to compress video. Please try again.")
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
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500">
              <Minimize2 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Compress Video</h1>
          </div>
          <p className="text-muted-foreground">Reduce your video file size while maintaining quality</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Video</CardTitle>
            <CardDescription>Choose a video file to compress</CardDescription>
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

            <div>
              <label className="mb-3 block text-sm font-medium">Compression Quality</label>
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2"
              >
                <option value="low">Low Quality (Smaller Size)</option>
                <option value="medium">Medium Quality (Balanced)</option>
                <option value="high">High Quality (Larger Size)</option>
              </select>
            </div>

            {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button
              onClick={handleCompress}
              disabled={!file || loading}
              size="lg"
              className="w-full bg-indigo-500 hover:bg-indigo-600"
            >
              {loading ? "Compressing..." : "Compress Video"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
