export interface User {
  _id: string
  email: string
  name: string
  password: string
  createdAt: Date
}

export interface PDFHistory {
  _id: string
  userId: string
  tool: string
  fileName: string
  fileUrl: string
  outputUrl?: string
  status: "processing" | "completed" | "failed"
  createdAt: Date
}

export interface AuthResponse {
  success: boolean
  message?: string
  user?: {
    _id: string
    email: string
    name: string
  }
}
