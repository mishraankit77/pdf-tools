"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Download, Trash2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { deleteHistoryItem, type HistoryItem } from "@/lib/auth"

interface HistoryTableProps {
  history: HistoryItem[]
}

export function HistoryTable({ history: initialHistory }: HistoryTableProps) {
  const { toast } = useToast()
  const [history, setHistory] = useState(initialHistory)

  function handleDelete(id: string) {
    try {
      deleteHistoryItem(id)
      setHistory(history.filter((item) => item.id !== id))
      toast({
        title: "Success",
        description: "History item deleted",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong",
      })
    }
  }

  const getToolColor = (tool: string) => {
    const colors: Record<string, string> = {
      merge: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
      split: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
      compress: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
    }
    return colors[tool] || "bg-muted"
  }

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 rounded-full bg-muted p-6">
          <svg className="h-12 w-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="mb-2 text-lg font-semibold">No files processed yet</h3>
        <p className="mb-4 text-sm text-muted-foreground">Start processing PDFs to see your history here</p>
        <Button asChild>
          <a href="/">Browse Tools</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tool</TableHead>
            <TableHead>File Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {history.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Badge className={getToolColor(item.tool)} variant="secondary">
                  {item.tool}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">{item.fileName}</TableCell>
              <TableCell>
                <Badge variant={item.status === "completed" ? "default" : "secondary"}>{item.status}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{format(new Date(item.createdAt), "PPp")}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button asChild variant="ghost" size="sm">
                    <a href={item.fileUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <a href={item.fileUrl} download>
                      <Download className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
