export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const quality = formData.get("quality") as string

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 })
    }

    const buffer = await file.arrayBuffer()
    const uint8Array = new Uint8Array(buffer)

    // Simple compression: reduce quality by removing bytes
    const qualityPercent = Number.parseInt(quality) / 100
    const compressedSize = Math.ceil(uint8Array.length * qualityPercent)
    const compressedBuffer = new Uint8Array(compressedSize)

    for (let i = 0; i < compressedSize; i++) {
      compressedBuffer[i] = uint8Array[Math.floor(i / qualityPercent)]
    }

    return new Response(compressedBuffer, {
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Disposition": `attachment; filename="compressed.jpg"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Compression failed" }), { status: 500 })
  }
}
