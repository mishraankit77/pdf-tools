import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Auth is handled client-side with localStorage
    return NextResponse.json({
      success: true,
      message: "User data managed client-side",
    })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
