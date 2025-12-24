import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import { PDFDocument } from "pdf-lib"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]

    if (files.length < 2) {
      return NextResponse.json({ success: false, message: "At least 2 PDF files are required" }, { status: 400 })
    }

    // Merge PDFs using pdf-lib
    const mergedPdf = await PDFDocument.create()

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await PDFDocument.load(arrayBuffer)
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
      copiedPages.forEach((page) => mergedPdf.addPage(page))
    }

    const mergedPdfBytes = await mergedPdf.save()
    const mergedBlob = new Blob([mergedPdfBytes], { type: "application/pdf" })
    const mergedFile = new File([mergedBlob], `merged-${Date.now()}.pdf`, { type: "application/pdf" })

    // Upload to Vercel Blob
    const blob = await put(mergedFile.name, mergedFile, {
      access: "public",
    })

    return NextResponse.json({
      success: true,
      url: blob.url,
      filename: mergedFile.name,
    })
  } catch (error) {
    console.error("Merge error:", error)
    return NextResponse.json({ success: false, message: "Failed to merge PDFs" }, { status: 500 })
  }
}
