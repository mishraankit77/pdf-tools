import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface ToolCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  color: string
}

export function ToolCard({ title, description, icon: Icon, href, color }: ToolCardProps) {
  return (
    <Link href={href}>
      <Card className="group h-full transition-all hover:shadow-lg hover:scale-[1.02]">
        <CardHeader>
          <div className={`mb-2 flex h-12 w-12 items-center justify-center rounded-lg ${color}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription className="text-sm">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="text-sm font-medium text-primary group-hover:underline">Select PDF files →</span>
        </CardContent>
      </Card>
    </Link>
  )
}
