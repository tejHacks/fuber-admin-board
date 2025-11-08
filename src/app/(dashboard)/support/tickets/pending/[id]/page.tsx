"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getTicketById, updateTicketStatus } from "@/lib/support-tickets-data"
import { Card, CardContent } from "@/components/ui/Card"
import { ArrowLeft } from "lucide-react"

export default function PendingTicketPage() {
  const router = useRouter()
  const params = useParams()
  const ticketId = params.id as string
  const [response, setResponse] = useState("")
  const [isSending, setIsSending] = useState(false)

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

  const handleSendResponse = () => {
    if (!response.trim()) {
      alert("Please enter a response before sending.")
      return
    }

    setIsSending(true)
    
    // Update the ticket status to Resolved
    updateTicketStatus(ticket.id, "Resolved")
    
    // Simulate sending
    setTimeout(() => {
      setIsSending(false)
      router.push("/support")
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-gray-900 py-4">New ticket</h1>
          <p className="text-2xl text-gray-600">Ticket ID: <span className="font-medium">{ticket.id}</span></p>
          <p className="text-2xl text-gray-600">Subject: {ticket.subject}</p>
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
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Ticket Description</label>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-md text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </div>
          </div>

          {/* Attachments */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Attachment</label>
            <div className="flex gap-3">
              <div className="w-32 h-24 bg-gray-100 rounded-md border border-gray-200"></div>
              <div className="w-32 h-24 bg-gray-100 rounded-md border border-gray-200"></div>
              <div className="w-32 h-24 bg-gray-100 rounded-md border border-gray-200"></div>
            </div>
          </div>

          {/* Admin's Response */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Admin's Response</label>
            <textarea
              className="w-full p-4 text-gray-700 bg-white border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#11294C] focus:border-transparent"
              rows={6}
              placeholder="Enter response to complaint"
              value={response}
              onChange={(e) => setResponse(e.target.value)}
            />
          </div>

          <div className="flex justify-center pt-4">
            <Button
              className="bg-[#11294C] text-white px-12 py-6 text-lg rounded-md font-semibold shadow-md hover:bg-[#0e203d] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleSendResponse}
              disabled={isSending}
            >
              {isSending ? "Sending..." : "Send Response"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}