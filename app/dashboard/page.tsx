"use client"

import { redirect } from "next/navigation"
import { useEffect, useState } from "react"
import { getCurrentUser, getHistory, type User, type HistoryItem } from "@/lib/auth"
import { Navbar } from "@/components/navbar"
import { HistoryTable } from "@/components/history-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Activity, Clock } from "lucide-react"

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()

    if (!currentUser) {
      redirect("/login")
      return
    }

    setUser(currentUser)

    // Get user's history
    const allHistory = getHistory()
    const userHistory = allHistory.filter((item) => item.userId === currentUser.id)
    setHistory(userHistory)
    setLoading(false)
  }, [])

  if (loading) {
    return <div>Loading...</div>
  }

  if (!user) {
    return null
  }

  // Calculate stats
  const totalFiles = history.length
  const recentFiles = history.filter((item) => {
    const dayAgo = new Date()
    dayAgo.setDate(dayAgo.getDate() - 1)
    return new Date(item.createdAt) >= dayAgo
  }).length

  const toolCounts = history.reduce(
    (acc, item) => {
      acc[item.tool] = (acc[item.tool] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const mostUsedTool = Object.entries(toolCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "None"

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">Manage your PDF files and view your processing history</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Files Processed</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalFiles}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{recentFiles}</div>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Most Used Tool</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{mostUsedTool}</div>
              <p className="text-xs text-muted-foreground">Your favorite</p>
            </CardContent>
          </Card>
        </div>

        {/* History Table */}
        <Card>
          <CardHeader>
            <CardTitle>Processing History</CardTitle>
            <CardDescription>View and manage your recently processed PDF files</CardDescription>
          </CardHeader>
          <CardContent>
            <HistoryTable history={history} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
