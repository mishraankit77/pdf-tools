"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scissors } from "lucide-react"

export default function SplitImagePage() {
  const [file, setFile] = useState<File | null>(null)
  const [rows, setRows] = useState("2")
  const [cols, setCols] = useState("2")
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

  const handleSplit = async () => {
    if (!file) {
      setError("Please select an image file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("rows", rows)
      formData.append("cols", cols)

      const response = await fetch("/api/tools/split-image", {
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

      saveToHistory("Split Image", file.name, file.size)
    } catch (err) {
      setError("Failed to split image. Please try again.")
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
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-500">
              <Scissors className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Split Image</h1>
          </div>
          <p className="text-muted-foreground">Divide an image into multiple sections</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Image</CardTitle>
            <CardDescription>Choose an image file to split</CardDescription>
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Rows</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={rows}
                  onChange={(e) => setRows(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Columns</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={cols}
                  onChange={(e) => setCols(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
              </div>
            </div>

            {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button
              onClick={handleSplit}
              disabled={!file || loading}
              size="lg"
              className="w-full bg-sky-500 hover:bg-sky-600"
            >
              {loading ? "Splitting..." : "Split Image"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
