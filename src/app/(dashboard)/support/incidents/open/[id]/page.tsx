"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getIncidentById, updateIncidentStatus } from "@/lib/support-incidents-data"
import { Card, CardContent } from "@/components/ui/Card"
import { ArrowLeft } from "lucide-react"

export default function OpenIncidentPage() {
  const router = useRouter()
  const params = useParams()
  const incidentId = params.id as string
  const [isResolved, setIsResolved] = useState(false)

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

  const handleResolve = () => {
    // Update the incident status
    updateIncidentStatus(incident.id, "Resolved")
    setIsResolved(true)
    
    // Navigate back after a short delay to show the green button
    setTimeout(() => {
      router.push("/support")
    }, 1500)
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

            <div>
              <label className="text-sm text-gray-500">Reporter Email</label>
              <div className="p-3 bg-gray-50 rounded-md">{incident.reportedBy.toLowerCase().replace(' ', '')}@email.com</div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Reporter Phone</label>
              <div className="p-3 bg-gray-50 rounded-md">+234 81 564 3453</div>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-500">Incident Description</label>
            <textarea
              readOnly
              className="w-full mt-2 p-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-md resize-none"
              rows={4}
              value="The incident occurred during a ride. The reporter has provided detailed information about the situation. This is a placeholder description that would contain the actual incident details as reported by the user."
            />
          </div>

          {/* Attachments */}
          <div>
            <label className="text-sm text-gray-500">Evidence/Attachment</label>
            <div className="flex gap-3 mt-3">
              <div className="w-40 h-30 bg-gray-100 rounded-md border border-gray-200"></div>
              <div className="w-40 h-30 bg-gray-100 rounded-md border border-gray-200"></div>
              <div className="w-40 h-30 bg-gray-100 rounded-md border border-gray-200"></div>
            </div>
          </div>

          <div className="flex justify-center pt-8">
            <Button
              className={`px-10 py-6 text-xl rounded-md font-semibold shadow-md transition-all ${
                isResolved
                  ? "bg-[#2E7D32] hover:bg-[#1B5E20] text-white"
                  : "bg-[#11294C] hover:bg-[#0e203d] text-white"
              }`}
              onClick={handleResolve}
              disabled={isResolved}
            >
              {isResolved ? "✓ Resolved" : "Resolve"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}