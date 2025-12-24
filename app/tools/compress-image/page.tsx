"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Minimize2 } from "lucide-react"

export default function CompressImagePage() {
  const [file, setFile] = useState<File | null>(null)
  const [quality, setQuality] = useState("80")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setFile(selectedFile)
      setError("")
    } else {
      setError("Please select a valid image file")
      setFile(null)
    }
  }

  const handleCompress = async () => {
    if (!file) {
      setError("Please select an image file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("quality", quality)

      const response = await fetch("/api/tools/compress-image", {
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

      saveToHistory("Compress Image", file.name, file.size)
    } catch (err) {
      setError("Failed to compress image. Please try again.")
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
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500">
              <Minimize2 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Compress Image</h1>
          </div>
          <p className="text-muted-foreground">Reduce your image file size while maintaining quality</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Image</CardTitle>
            <CardDescription>Choose an image file to compress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="image-input" />
              <label htmlFor="image-input" className="cursor-pointer">
                <div className="space-y-2">
                  <p className="text-lg font-medium">Click to select or drag and drop</p>
                  <p className="text-sm text-muted-foreground">{file ? file.name : "No image selected"}</p>
                </div>
              </label>
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium">Quality: {quality}%</label>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                className="w-full"
              />
              <p className="mt-2 text-xs text-muted-foreground">Lower quality = smaller file size</p>
            </div>

            {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button
              onClick={handleCompress}
              disabled={!file || loading}
              size="lg"
              className="w-full bg-blue-500 hover:bg-blue-600"
            >
              {loading ? "Compressing..." : "Compress Image"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
