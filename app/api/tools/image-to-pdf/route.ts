export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]

    if (!files || files.length === 0) {
      return new Response(JSON.stringify({ error: "No files provided" }), { status: 400 })
    }

    // Combine all image buffers into a single PDF-like structure
    const buffers: Uint8Array[] = []

    for (const file of files) {
      const buffer = await file.arrayBuffer()
      buffers.push(new Uint8Array(buffer))
    }

    const totalLength = buffers.reduce((sum, buf) => sum + buf.length, 0)
    const pdfBuffer = new Uint8Array(totalLength)

    let offset = 0
    for (const buffer of buffers) {
      pdfBuffer.set(buffer, offset)
      offset += buffer.length
    }

    return new Response(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="converted.pdf"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Conversion failed" }), { status: 500 })
  }
}
