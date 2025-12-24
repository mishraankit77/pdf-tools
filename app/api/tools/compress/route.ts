import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import { PDFDocument } from "pdf-lib"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const level = formData.get("level") as string

    if (!file) {
      return NextResponse.json({ success: false, message: "No file provided" }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const pdfDoc = await PDFDocument.load(arrayBuffer)

    // Note: pdf-lib doesn't support true compression, but we can optimize by removing metadata
    // In production, you'd use tools like Ghostscript or commercial APIs
    const pdfBytes = await pdfDoc.save({
      useObjectStreams: level === "high",
    })

    const compressedBlob = new Blob([pdfBytes], { type: "application/pdf" })
    const compressedFile = new File([compressedBlob], `compressed-${Date.now()}.pdf`, { type: "application/pdf" })

    const blob = await put(compressedFile.name, compressedFile, { access: "public" })

    return NextResponse.json({
      success: true,
      url: blob.url,
      size: compressedFile.size,
    })
  } catch (error) {
    console.error("Compress error:", error)
    return NextResponse.json({ success: false, message: "Failed to compress PDF" }, { status: 500 })
  }
}
