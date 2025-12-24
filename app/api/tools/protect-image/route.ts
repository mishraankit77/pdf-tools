export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 })
    }

    // For demonstration, return the original file with modified headers
    // Real implementation would add watermark using Canvas API
    const buffer = await file.arrayBuffer()

    return new Response(buffer, {
      headers: {
        "Content-Type": file.type,
        "Content-Disposition": `attachment; filename="protected.png"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Protection failed" }), { status: 500 })
  }
}
