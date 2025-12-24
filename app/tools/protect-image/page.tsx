"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock } from "lucide-react"

export default function ProtectImagePage() {
  const [file, setFile] = useState<File | null>(null)
  const [watermark, setWatermark] = useState("Protected")
  const [opacity, setOpacity] = useState("50")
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

  const handleProtect = async () => {
    if (!file) {
      setError("Please select an image file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("watermark", watermark)
      formData.append("opacity", opacity)

      const response = await fetch("/api/tools/protect-image", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Protection failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `protected_${file.name}`
      a.click()

      saveToHistory("Protect Image", file.name, file.size)
    } catch (err) {
      setError("Failed to protect image. Please try again.")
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
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-stone-500">
              <Lock className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Protect Image</h1>
          </div>
          <p className="text-muted-foreground">Add watermark protection to your images</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Image</CardTitle>
            <CardDescription>Choose an image file to protect</CardDescription>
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
              <label className="mb-2 block text-sm font-medium">Watermark Text</label>
              <input
                type="text"
                value={watermark}
                onChange={(e) => setWatermark(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2"
                placeholder="Enter watermark text"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium">Opacity: {opacity}%</label>
              <input
                type="range"
                min="10"
                max="100"
                value={opacity}
                onChange={(e) => setOpacity(e.target.value)}
                className="w-full"
              />
            </div>

            {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button
              onClick={handleProtect}
              disabled={!file || loading}
              size="lg"
              className="w-full bg-stone-500 hover:bg-stone-600"
            >
              {loading ? "Protecting..." : "Add Watermark"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
