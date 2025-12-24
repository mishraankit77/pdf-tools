"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Combine, X } from "lucide-react"

export default function MergeImagePage() {
  const [files, setFiles] = useState<File[]>([])
  const [layout, setLayout] = useState("vertical")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    const validFiles = selectedFiles.filter((f) => f.type.startsWith("image/"))

    if (validFiles.length === selectedFiles.length) {
      setFiles([...files, ...validFiles])
      setError("")
    } else {
      setError("Some files are not valid image files")
    }
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleMerge = async () => {
    if (files.length < 2) {
      setError("Please select at least 2 images")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      files.forEach((file) => {
        formData.append("files", file)
      })
      formData.append("layout", layout)

      const response = await fetch("/api/tools/merge-image", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Merge failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `merged_images_${Date.now()}.png`
      a.click()

      saveToHistory(
        "Merge Image",
        `${files.length} images`,
        files.reduce((sum, f) => sum + f.size, 0),
      )
    } catch (err) {
      setError("Failed to merge images. Please try again.")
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
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500">
              <Combine className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Merge Image</h1>
          </div>
          <p className="text-muted-foreground">Combine multiple images into one</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Images</CardTitle>
            <CardDescription>Choose 2 or more images to merge</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
                id="image-input"
              />
              <label htmlFor="image-input" className="cursor-pointer">
                <div className="space-y-2">
                  <p className="text-lg font-medium">Click to select or drag and drop</p>
                  <p className="text-sm text-muted-foreground">
                    {files.length > 0 ? `${files.length} image(s) selected` : "No images selected"}
                  </p>
                </div>
              </label>
            </div>

            {files.length > 0 && (
              <>
                <div className="space-y-3">
                  <h3 className="font-medium">Selected Images:</h3>
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-3"
                      >
                        <p className="text-sm font-medium">{file.name}</p>
                        <button onClick={() => removeFile(index)} className="rounded-lg p-1 hover:bg-destructive/10">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-medium">Layout</label>
                  <select
                    value={layout}
                    onChange={(e) => setLayout(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                  >
                    <option value="vertical">Vertical Stack</option>
                    <option value="horizontal">Horizontal Stack</option>
                    <option value="grid">Grid Layout</option>
                  </select>
                </div>
              </>
            )}

            {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button
              onClick={handleMerge}
              disabled={files.length < 2 || loading}
              size="lg"
              className="w-full bg-cyan-500 hover:bg-cyan-600"
            >
              {loading ? "Merging..." : "Merge Images"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
