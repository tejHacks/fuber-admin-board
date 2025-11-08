"use client"

import Image from "next/image"

interface UserAvatarProps {
  name: string
  image?: string
}

export function UserAvatar({ name, image }: UserAvatarProps) {
  const isValidUrl = (url: string | undefined): boolean => {
    if (!url) return false
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const imageUrl = isValidUrl(image) ? image : "/assets/ellen-paul.jpg"

  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-muted">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={name}
          fill
          className="object-cover"
          sizes="40px"
          onError={() => console.log("[v0] Image failed to load:", imageUrl)}
        />
      </div>
      <span className="text-sm font-medium text-foreground">{name}</span>
    </div>
  )
}
