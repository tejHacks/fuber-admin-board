"use client"

import { ArrowLeft, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

interface PageHeaderProps {
  title: string
  tagline?: string
  showBackButton?: boolean
  onBack?: () => void
}

export function PageHeader({
  title,
  tagline,
  showBackButton = true,
  onBack,
}: PageHeaderProps) {
  const router = useRouter()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      router.back()
    }
  }

  return (
    <div className="space-y-4 bg-[#FFFFFF] rounded-xl px-4 py-3">
      {/* Header */}
      <div className="flex items-center gap-4">
        {showBackButton && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="h-10 w-10 hover:bg-gray-200"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
        )}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h1>
      </div>

      {/* Tagline */}
      {tagline && (
        <div className="flex items-center gap-2 text-gray-600">
          <span className="text-base md:text-lg">{tagline}</span>
          <Sparkles className="h-5 w-5 text-green-600" />
        </div>
      )}
    </div>
  )
}