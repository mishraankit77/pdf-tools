export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 })
    }

    // For demonstration, return the original file
    // Real implementation would remove watermark using image processing
    const buffer = await file.arrayBuffer()

    return new Response(buffer, {
      headers: {
        "Content-Type": file.type,
        "Content-Disposition": `attachment; filename="unlocked.png"`,
      },
    })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: "Unlock failed" }), { status: 500 })
  }
}
