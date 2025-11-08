"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getIncidentById, updateIncidentStatus } from "@/lib/support-incidents-data"
import { Card, CardContent } from "@/components/ui/Card"
import { ArrowLeft } from "lucide-react"

export default function PendingIncidentPage() {
  const router = useRouter()
  const params = useParams()
  const incidentId = params.id as string
  const [response, setResponse] = useState("")
  const [isSending, setIsSending] = useState(false)

  // Find the incident by ID
  const incident = getIncidentById(`#${incidentId}`)

  if (!incident) {
    return (
      <div className="p-6">
        <p className="text-gray-700 text-center">
          Incident not found. <button className="underline" onClick={() => router.push("/support")}>Go back</button>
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
    
    // Update the incident status to Resolved
    updateIncidentStatus(incident.id, "Resolved")
    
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
          <h1 className="text-4xl font-semibold text-gray-900 py-4">Reported Incident</h1>
          <p className="text-2xl text-gray-600">Incident ID: <span className="font-medium">{incident.id}</span></p>
          <p className="text-2xl text-gray-600">Type: {incident.type}</p>
        </div>        
        <Button
          variant="outline"
          className="flex items-center gap-2"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
      </div>

      {/* Incident Details Card */}
      <h4 className="text-lg font-semibold text-gray-900 pb-0">Incident Details</h4>
      <Card className="border-gray-200 shadow-sm">
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-gray-500">Reported By</label>
              <div className="p-3 bg-gray-50 rounded-md">
                {incident.reportedBy}
                <span className="text-xs text-gray-500 ml-2">({incident.reportedByType})</span>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Accused Party</label>
              <div className="p-3 bg-gray-50 rounded-md">
                {incident.accusedParty}
                <span className="text-xs text-gray-500 ml-2">({incident.accusedPartyType})</span>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Incident Type</label>
              <div className="p-3 bg-gray-50 rounded-md">{incident.type}</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Date Submitted</label>
              <div className="p-3 bg-gray-50 rounded-md">{incident.submittedOn}</div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Incident Description</label>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-md text-gray-700">
              The incident occurred during a ride. The reporter has provided detailed information about the situation and is awaiting a response from the admin team. This incident requires immediate attention and proper resolution.
            </div>
          </div>

          {/* Attachments */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Evidence/Attachment</label>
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
              placeholder="Enter response to the incident report"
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