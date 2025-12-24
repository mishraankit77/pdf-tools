import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import { PDFDocument } from "pdf-lib"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const mode = formData.get("mode") as string
    const ranges = formData.get("ranges") as string

    if (!file) {
      return NextResponse.json({ success: false, message: "No file provided" }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const pdfDoc = await PDFDocument.load(arrayBuffer)
    const totalPages = pdfDoc.getPageCount()
    const resultUrls: string[] = []

    if (mode === "pages") {
      // Split into individual pages
      for (let i = 0; i < totalPages; i++) {
        const newPdf = await PDFDocument.create()
        const [copiedPage] = await newPdf.copyPages(pdfDoc, [i])
        newPdf.addPage(copiedPage)

        const pdfBytes = await newPdf.save()
        const blob = new Blob([pdfBytes], { type: "application/pdf" })
        const newFile = new File([blob], `split-page-${i + 1}-${Date.now()}.pdf`, { type: "application/pdf" })

        const uploadedBlob = await put(newFile.name, newFile, { access: "public" })
        resultUrls.push(uploadedBlob.url)
      }
    } else if (mode === "range") {
      // Parse ranges (e.g., "1-3, 5, 7-10")
      const rangeList = ranges.split(",").map((r) => r.trim())

      for (const range of rangeList) {
        const newPdf = await PDFDocument.create()

        if (range.includes("-")) {
          const [start, end] = range.split("-").map((n) => Number.parseInt(n.trim()) - 1)
          const pageIndices = Array.from({ length: end - start + 1 }, (_, i) => start + i)
          const copiedPages = await newPdf.copyPages(pdfDoc, pageIndices)
          copiedPages.forEach((page) => newPdf.addPage(page))
        } else {
          const pageIndex = Number.parseInt(range) - 1
          const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageIndex])
          newPdf.addPage(copiedPage)
        }

        const pdfBytes = await newPdf.save()
        const blob = new Blob([pdfBytes], { type: "application/pdf" })
        const newFile = new File([blob], `split-${range}-${Date.now()}.pdf`, { type: "application/pdf" })

        const uploadedBlob = await put(newFile.name, newFile, { access: "public" })
        resultUrls.push(uploadedBlob.url)
      }
    }

    return NextResponse.json({
      success: true,
      urls: resultUrls,
    })
  } catch (error) {
    console.error("Split error:", error)
    return NextResponse.json({ success: false, message: "Failed to split PDF" }, { status: 500 })
  }
}
