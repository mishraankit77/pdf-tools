"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Download, Loader2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function CompressPDFPage() {
  const { toast } = useToast()
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [compressionLevel, setCompressionLevel] = useState("medium")
  const [resultUrl, setResultUrl] = useState("")
  const [originalSize, setOriginalSize] = useState(0)
  const [compressedSize, setCompressedSize] = useState(0)

  async function handleCompress() {
    if (files.length === 0) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a PDF file to compress",
      })
      return
    }

    setProcessing(true)
    setOriginalSize(files[0].size)

    try {
      const formData = new FormData()
      formData.append("file", files[0])
      formData.append("level", compressionLevel)

      const response = await fetch("/api/tools/compress", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setResultUrl(data.url)
        setCompressedSize(data.size)
        toast({
          title: "Success",
          description: "PDF compressed successfully!",
        })
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: data.message || "Failed to compress PDF",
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

  const compressionRatio = originalSize && compressedSize ? ((1 - compressedSize / originalSize) * 100).toFixed(1) : "0"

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
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              Compress PDF File
            </CardTitle>
            <CardDescription>Reduce PDF file size while maintaining quality</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FileUpload onFilesChange={setFiles} maxFiles={1} />

            <div className="space-y-4">
              <Label>Compression Level</Label>
              <RadioGroup value={compressionLevel} onValueChange={setCompressionLevel}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low" className="font-normal">
                    Low compression (higher quality)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="font-normal">
                    Medium compression (recommended)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high" className="font-normal">
                    High compression (smaller file)
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {!resultUrl ? (
              <Button onClick={handleCompress} disabled={files.length === 0 || processing} className="w-full" size="lg">
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Compressing PDF...
                  </>
                ) : (
                  "Compress PDF"
                )}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="mb-2 text-sm font-medium text-foreground">Compression complete!</p>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-muted-foreground">Original size</p>
                      <p className="font-semibold">{(originalSize / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Compressed size</p>
                      <p className="font-semibold">{(compressedSize / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Reduced by {compressionRatio}% • Files deleted after 1 hour
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button asChild className="flex-1" size="lg">
                    <a href={resultUrl} download>
                      <Download className="mr-2 h-4 w-4" />
                      Download Compressed PDF
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFiles([])
                      setResultUrl("")
                      setOriginalSize(0)
                      setCompressedSize(0)
                    }}
                  >
                    Compress Another
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
