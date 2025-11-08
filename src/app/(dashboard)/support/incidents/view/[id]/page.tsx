"use client"

import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getIncidentById } from "@/lib/support-incidents-data"
import { Card, CardContent } from "@/components/ui/Card"
import { ArrowLeft } from "lucide-react"

export default function ViewIncidentPage() {
  const router = useRouter()
  const params = useParams()
  const incidentId = params.id as string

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-gray-900 py-4">Incident Details</h1>
          <p className="text-2xl text-gray-600">Incident ID: <span className="font-medium">{incident.id}</span></p>
          <p className="text-2xl text-gray-600">Type: {incident.type}</p>
          <div className="mt-2">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[#E8F5E9] text-[#2E7D32]">
              {incident.status}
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
              value="The incident occurred during a ride. The reporter has provided detailed information about the situation. This incident has been reviewed and resolved by the admin team."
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

          {/* Admin Response (for resolved incidents) */}
          <div>
            <label className="text-sm text-gray-500">Admin's Response</label>
            <div className="mt-2 p-4 bg-blue-50 border border-blue-200 rounded-md text-gray-700">
              This incident has been thoroughly investigated and resolved. Appropriate action has been taken based on our community guidelines and policies.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}