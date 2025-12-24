export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const startTime = formData.get("startTime") as string
    const endTime = formData.get("endTime") as string

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 })
    }

    // Parse time strings (MM:SS format)
    const parseTime = (timeStr: string) => {
      const parts = timeStr.split(":")
      return (Number.parseInt(parts[0]) * 60 + Number.parseInt(parts[1])) * 1000 // Convert to ms
    }

    const startMs = parseTime(startTime)
    const endMs = parseTime(endTime)

    // Extract portion of video buffer (simple mock - real splitting requires ffmpeg)
    const buffer = await file.arrayBuffer()
    const uint8Array = new Uint8Array(buffer)

    // Calculate approximate byte range based on time (simplified)
    const totalDurationSeconds = 300 // Assume 5 min for demo
    const bytesPerSecond = uint8Array.length / totalDurationSeconds

    const startByte = Math.floor((startMs / 1000) * bytesPerSecond)
    const endByte = Math.floor((endMs / 1000) * bytesPerSecond)

    const extractedBuffer = uint8Array.slice(startByte, endByte)

    return new Response(extractedBuffer, {
      headers: {
        "Content-Type": "video/mp4",
        "Content-Disposition": `attachment; filename="split.mp4"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Split failed" }), { status: 500 })
  }
}
