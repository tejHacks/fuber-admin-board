"use client"

import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getTicketById } from "@/lib/support-tickets-data"
import { Card, CardContent } from "@/components/ui/Card"
import { ArrowLeft } from "lucide-react"

export default function ViewTicketPage() {
  const router = useRouter()
  const params = useParams()
  const ticketId = params.id as string

  // Find the ticket by ID
  const ticket = getTicketById(`#${ticketId}`)

  if (!ticket) {
    return (
      <div className="p-6">
        <p className="text-gray-700 text-center">
          Ticket not found. <button className="underline" onClick={() => router.push("/support")}>Go back</button>
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-gray-900 py-4">Ticket Details</h1>
          <p className="text-2xl text-gray-600">Ticket ID: <span className="font-medium">{ticket.id}</span></p>
          <p className="text-2xl text-gray-600">Subject: {ticket.subject}</p>
          <div className="mt-2">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[#E8F5E9] text-[#2E7D32]">
              {ticket.status}
            </span>
          </div>
        </div>        
        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
      </div>

      {/* Ticket Details Card */}
      <h4 className="text-lg font-semibold text-gray-900 pb-0">Ticket Details</h4>
      <Card className="border-gray-200 shadow-sm">
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-gray-500">Name</label>
              <div className="p-3 bg-gray-50 rounded-md">{ticket.submittedBy}</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Email Address</label>
              <div className="p-3 bg-gray-50 rounded-md">aishalawal@gmail.com</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Phone Number</label>
              <div className="p-3 bg-gray-50 rounded-md">+234 81 564 3453</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Address</label>
              <div className="p-3 bg-gray-50 rounded-md">No. 5, Peace Estate. Gbagada Phase 2.</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">State</label>
              <div className="p-3 bg-gray-50 rounded-md">Lagos</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Date Submitted</label>
              <div className="p-3 bg-gray-50 rounded-md">{ticket.submittedOn}</div>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-500">Ticket Description</label>
            <textarea
              readOnly
              className="w-full mt-2 p-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-md resize-none"
              rows={4}
              value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam..."
            />
          </div>

          {/* Attachments */}
          <div>
            <label className="text-sm text-gray-500">Attachment</label>
            <div className="flex gap-3 mt-3">
              <div className="w-40 h-30 bg-gray-100 rounded-md border border-gray-200"></div>
              <div className="w-40 h-30 bg-gray-100 rounded-md border border-gray-200"></div>
              <div className="w-40 h-30 bg-gray-100 rounded-md border border-gray-200"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}