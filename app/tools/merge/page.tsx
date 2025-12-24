"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Download, Loader2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { getCurrentUser, addToHistory } from "@/lib/auth"

export default function MergePDFPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [mergedUrl, setMergedUrl] = useState<string>("")

  async function handleMerge() {
    if (files.length < 2) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select at least 2 PDF files to merge",
      })
      return
    }

    setProcessing(true)

    try {
      const formData = new FormData()
      files.forEach((file) => {
        formData.append("files", file)
      })

      const response = await fetch("/api/tools/merge", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setMergedUrl(data.url)

        const user = getCurrentUser()
        if (user) {
          addToHistory({
            userId: user.id,
            tool: "merge",
            fileName: data.filename,
            fileUrl: data.url,
            status: "completed",
          })
        }

        toast({
          title: "Success",
          description: "PDFs merged successfully!",
        })
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: data.message || "Failed to merge PDFs",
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
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              Merge PDF Files
            </CardTitle>
            <CardDescription>
              Combine multiple PDF files into one document. Upload your files in the order you want them merged.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FileUpload onFilesChange={setFiles} maxFiles={20} allowReorder />

            {!mergedUrl ? (
              <Button onClick={handleMerge} disabled={files.length < 2 || processing} className="w-full" size="lg">
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Merging PDFs...
                  </>
                ) : (
                  `Merge ${files.length} PDF${files.length !== 1 ? "s" : ""}`
                )}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="mb-2 text-sm font-medium text-foreground">Your merged PDF is ready!</p>
                  <p className="text-xs text-muted-foreground">The file will be automatically deleted after 1 hour</p>
                </div>
                <div className="flex gap-2">
                  <Button asChild className="flex-1" size="lg">
                    <a href={mergedUrl} download>
                      <Download className="mr-2 h-4 w-4" />
                      Download Merged PDF
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFiles([])
                      setMergedUrl("")
                    }}
                  >
                    Merge Another
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* How it works section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>How to merge PDFs</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  1
                </span>
                <span>Click the upload area or drag and drop your PDF files</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  2
                </span>
                <span>Arrange the files in the order you want them merged using the arrow buttons</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  3
                </span>
                <span>Click the Merge button to combine all PDFs into one file</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  4
                </span>
                <span>Download your merged PDF file</span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
