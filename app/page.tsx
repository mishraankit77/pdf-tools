import { Navbar } from "@/components/navbar"
import { ToolCard } from "@/components/tool-card"
import { Combine, Scissors, Minimize2, FileImage, Lock, Unlock, Film, ImageIcon } from "lucide-react"

export default function HomePage() {
  const videoTools = [
    {
      title: "Compress Video",
      description: "Reduce video file size while maintaining quality",
      icon: Minimize2,
      href: "/tools/compress-video",
      color: "bg-indigo-500",
    },
    {
      title: "Merge Video",
      description: "Combine multiple video files into one",
      icon: Combine,
      href: "/tools/merge-video",
      color: "bg-violet-500",
    },
    {
      title: "Split Video",
      description: "Extract segments or split video into multiple files",
      icon: Scissors,
      href: "/tools/split-video",
      color: "bg-fuchsia-500",
    },
  ]

  const imageTools = [
    {
      title: "Merge Image",
      description: "Combine multiple images into one",
      icon: Combine,
      href: "/tools/merge-image",
      color: "bg-cyan-500",
    },
    {
      title: "Split Image",
      description: "Extract sections or split images",
      icon: Scissors,
      href: "/tools/split-image",
      color: "bg-sky-500",
    },
    {
      title: "Compress Image",
      description: "Reduce image file size while maintaining quality",
      icon: Minimize2,
      href: "/tools/compress-image",
      color: "bg-blue-500",
    },
    {
      title: "Image to PDF",
      description: "Convert images to PDF format",
      icon: FileImage,
      href: "/tools/image-to-pdf",
      color: "bg-slate-500",
    },
    {
      title: "Protect Image",
      description: "Add watermark protection to your images",
      icon: Lock,
      href: "/tools/protect-image",
      color: "bg-stone-500",
    },
    {
      title: "Unlock Image",
      description: "Remove watermark protection from images",
      icon: Unlock,
      href: "/tools/unlock-image",
      color: "bg-zinc-500",
    },
  ]

  const pdfTools = [
    {
      title: "Merge PDF",
      description: "Combine multiple PDF files into one document",
      icon: Combine,
      href: "/tools/merge",
      color: "bg-red-500",
    },
    {
      title: "Split PDF",
      description: "Extract pages or split PDF into multiple files",
      icon: Scissors,
      href: "/tools/split",
      color: "bg-orange-500",
    },
    {
      title: "Compress PDF",
      description: "Reduce PDF file size while maintaining quality",
      icon: Minimize2,
      href: "/tools/compress",
      color: "bg-green-500",
    },
    {
      title: "PDF to Image",
      description: "Convert PDF pages to JPG or PNG images",
      icon: FileImage,
      href: "/tools/to-image",
      color: "bg-purple-500",
    },
    {
      title: "Protect PDF",
      description: "Add password protection to your PDF files",
      icon: Lock,
      href: "/tools/protect",
      color: "bg-amber-500",
    },
    {
      title: "Unlock PDF",
      description: "Remove password protection from PDF files",
      icon: Unlock,
      href: "/tools/unlock",
      color: "bg-teal-500",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-background to-muted/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl">
              Every tool you need for Videos, Images & PDFs
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Merge, split, compress, and convert your media files with ease. All your tools in one place, completely
              free and easy to use.
            </p>
          </div>
        </div>
      </section>

      {/* Video Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-2">
          <Film className="h-8 w-8 text-indigo-500" />
          <h2 className="text-3xl font-bold">Video Tools</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videoTools.map((tool) => (
            <ToolCard key={tool.title} {...tool} />
          ))}
        </div>
      </section>

      {/* Image Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-border">
        <div className="mb-4 flex items-center gap-2">
          <ImageIcon className="h-8 w-8 text-cyan-500" />
          <h2 className="text-3xl font-bold">Image Tools</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {imageTools.map((tool) => (
            <ToolCard key={tool.title} {...tool} />
          ))}
        </div>
      </section>

      {/* PDF Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-border">
        <div className="mb-4 flex items-center gap-2">
          <FileImage className="h-8 w-8 text-red-500" />
          <h2 className="text-3xl font-bold">PDF Tools</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pdfTools.map((tool) => (
            <ToolCard key={tool.title} {...tool} />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <svg className="h-8 w-8 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your files are encrypted and automatically deleted after processing
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <svg className="h-8 w-8 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Fast Processing</h3>
              <p className="text-muted-foreground">Powerful servers ensure quick processing of your media files</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <svg className="h-8 w-8 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Cloud Based</h3>
              <p className="text-muted-foreground">Access your tools from anywhere, no installation required</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 PDFTools. All rights reserved. Built with Next.js.
          </p>
        </div>
      </footer>
    </div>
  )
}
