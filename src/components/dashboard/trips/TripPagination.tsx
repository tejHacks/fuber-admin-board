"use client"

import { Button } from "@/components/ui/button"

interface TripPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function TripPagination({ currentPage, totalPages, onPageChange }: TripPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const visiblePages = pages.slice(Math.max(0, currentPage - 2), Math.min(totalPages, currentPage + 1))

  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="h-10 w-10"
      >
        ←
      </Button>

      {visiblePages.map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "default" : "outline"}
          size="sm"
          onClick={() => onPageChange(page)}
          className="h-10 w-10"
        >
          {page}
        </Button>
      ))}

      {currentPage + 1 < totalPages && (
        <>
          <span className="text-muted-foreground">...</span>
          <Button variant="outline" size="sm" onClick={() => onPageChange(totalPages)} className="h-10 w-10">
            {totalPages}
          </Button>
        </>
      )}

      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="h-10 w-10"
      >
        →
      </Button>
    </div>
  )
}
