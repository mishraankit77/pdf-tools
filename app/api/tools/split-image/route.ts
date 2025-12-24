export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const rows = formData.get("rows") as string
    const cols = formData.get("cols") as string

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 })
    }

    // For simplicity, return the original file (real implementation would use canvas/image processing)
    const buffer = await file.arrayBuffer()

    return new Response(buffer, {
      headers: {
        "Content-Type": file.type,
        "Content-Disposition": `attachment; filename="split.png"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Split failed" }), { status: 500 })
  }
}
