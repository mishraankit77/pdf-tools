"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Download, Loader2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function SplitPDFPage() {
  const { toast } = useToast()
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [splitMode, setSplitMode] = useState<"pages" | "range">("pages")
  const [pageRanges, setPageRanges] = useState("")
  const [resultUrls, setResultUrls] = useState<string[]>([])

  async function handleSplit() {
    if (files.length === 0) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a PDF file to split",
      })
      return
    }

    setProcessing(true)

    try {
      const formData = new FormData()
      formData.append("file", files[0])
      formData.append("mode", splitMode)
      formData.append("ranges", pageRanges)

      const response = await fetch("/api/tools/split", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setResultUrls(data.urls)
        toast({
          title: "Success",
          description: "PDF split successfully!",
        })
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: data.message || "Failed to split PDF",
        })
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      })
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
                  />
                </svg>
              </div>
              Split PDF File
            </CardTitle>
            <CardDescription>Extract specific pages or split your PDF into multiple files</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FileUpload onFilesChange={setFiles} maxFiles={1} />

            <div className="space-y-4">
              <Label>Split Mode</Label>
              <RadioGroup value={splitMode} onValueChange={(value: string) => setSplitMode(value as "pages" | "range")}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pages" id="pages" />
                  <Label htmlFor="pages" className="font-normal">
                    Split into individual pages
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="range" id="range" />
                  <Label htmlFor="range" className="font-normal">
                    Extract specific page ranges
                  </Label>
                </div>
              </RadioGroup>

              {splitMode === "range" && (
                <div className="space-y-2">
                  <Label htmlFor="ranges">Page Ranges</Label>
                  <Input
                    id="ranges"
                    placeholder="e.g., 1-3, 5, 7-10"
                    value={pageRanges}
                    onChange={(e) => setPageRanges(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter page ranges separated by commas. Example: 1-3, 5, 7-10
                  </p>
                </div>
              )}
            </div>

            {resultUrls.length === 0 ? (
              <Button onClick={handleSplit} disabled={files.length === 0 || processing} className="w-full" size="lg">
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Splitting PDF...
                  </>
                ) : (
                  "Split PDF"
                )}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="mb-2 text-sm font-medium text-foreground">
                    Your PDF has been split into {resultUrls.length} file{resultUrls.length !== 1 ? "s" : ""}!
                  </p>
                  <p className="text-xs text-muted-foreground">Files will be automatically deleted after 1 hour</p>
                </div>
                <div className="space-y-2">
                  {resultUrls.map((url, index) => (
                    <Button key={url} asChild variant="outline" className="w-full bg-transparent">
                      <a href={url} download>
                        <Download className="mr-2 h-4 w-4" />
                        Download Part {index + 1}
                      </a>
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFiles([])
                    setResultUrls([])
                    setPageRanges("")
                  }}
                  className="w-full"
                >
                  Split Another PDF
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
