export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]

    if (!files || files.length < 2) {
      return new Response(JSON.stringify({ error: "At least 2 files required" }), { status: 400 })
    }

    // Concatenate all video buffers (simple mock - real merging requires ffmpeg)
    const buffers: Uint8Array[] = []

    for (const file of files) {
      const buffer = await file.arrayBuffer()
      buffers.push(new Uint8Array(buffer))
    }

    // Combine all buffers
    const totalLength = buffers.reduce((sum, buf) => sum + buf.length, 0)
    const mergedBuffer = new Uint8Array(totalLength)

    let offset = 0
    for (const buffer of buffers) {
      mergedBuffer.set(buffer, offset)
      offset += buffer.length
    }

    return new Response(mergedBuffer, {
      headers: {
        "Content-Type": "video/mp4",
        "Content-Disposition": `attachment; filename="merged.mp4"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Merge failed" }), { status: 500 })
  }
}
