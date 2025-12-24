"use client"

import { useCallback, useState } from "react"
import { Upload, X, GripVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface FileWithPreview extends File {
  preview?: string
  id: string
}

interface FileUploadProps {
  onFilesChange: (files: File[]) => void
  accept?: string
  maxFiles?: number
  allowReorder?: boolean
}

export function FileUpload({ onFilesChange, accept = ".pdf", maxFiles = 10, allowReorder = false }: FileUploadProps) {
  const [files, setFiles] = useState<FileWithPreview[]>([])
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = useCallback(
    (newFiles: FileList | null) => {
      if (!newFiles) return

      const fileArray = Array.from(newFiles).map((file) => ({
        ...file,
        id: Math.random().toString(36).substring(7),
      })) as FileWithPreview[]

      const updatedFiles = [...files, ...fileArray].slice(0, maxFiles)
      setFiles(updatedFiles)
      onFilesChange(updatedFiles)
    },
    [files, maxFiles, onFilesChange],
  )

  const removeFile = (id: string) => {
    const updatedFiles = files.filter((f) => f.id !== id)
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }

  const moveFile = (fromIndex: number, toIndex: number) => {
    const updatedFiles = [...files]
    const [movedFile] = updatedFiles.splice(fromIndex, 1)
    updatedFiles.splice(toIndex, 0, movedFile)
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }

  return (
    <div className="space-y-4">
      <div
        className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          dragOver ? "border-primary bg-primary/5" : "border-border"
        }`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          handleFiles(e.dataTransfer.files)
        }}
      >
        <Upload className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
        <h3 className="mb-2 text-lg font-semibold">Drop PDF files here</h3>
        <p className="mb-4 text-sm text-muted-foreground">or click to browse from your computer</p>
        <input
          type="file"
          accept={accept}
          multiple={maxFiles > 1}
          onChange={(e) => handleFiles(e.target.files)}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <Card key={file.id} className="flex items-center gap-3 p-3">
              {allowReorder && (
                <div className="flex flex-col gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => moveFile(index, Math.max(0, index - 1))}
                    disabled={index === 0}
                  >
                    ↑
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => moveFile(index, Math.min(files.length - 1, index + 1))}
                    disabled={index === files.length - 1}
                  >
                    ↓
                  </Button>
                </div>
              )}
              <GripVertical className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 truncate">
                <p className="truncate font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeFile(file.id)}>
                <X className="h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
