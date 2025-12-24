export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]
    const layout = formData.get("layout") as string

    if (!files || files.length < 2) {
      return new Response(JSON.stringify({ error: "At least 2 files required" }), { status: 400 })
    }

    // Load all images as data URLs
    const imagePromises = files.map(async (file) => {
      return await file.arrayBuffer()
    })

    const buffers = await Promise.all(imagePromises)

    // Create canvas and merge images (simplified - returns concatenated buffer)
    const totalSize = buffers.reduce((sum, buf) => sum + (buf as ArrayBuffer).byteLength, 0)
    const merged = new Uint8Array(totalSize)

    let offset = 0
    for (const buf of buffers) {
      const arr = new Uint8Array(buf as ArrayBuffer)
      merged.set(arr, offset)
      offset += arr.length
    }

    return new Response(merged, {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `attachment; filename="merged.png"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Merge failed" }), { status: 500 })
  }
}
