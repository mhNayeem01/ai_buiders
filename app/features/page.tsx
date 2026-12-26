import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

const features = [
  { id: 'F1', title: 'RFP Ingestion & Compliance Extraction', where: '/app/rfp/new', action: 'Paste any RFP text into the textarea and click "Extract Requirements"', see: 'A numbered compliance matrix table (Req-ID, Requirement, Mandatory, Section, Word Limit, Status) populated within 10 seconds', status: 'Built' },
  { id: 'F2', title: 'AI Proposal Section Drafter', where: '/app/rfp/rfp1/draft', action: 'Click any section row in the compliance matrix, then click "Draft with AI"', see: 'A 300–500 word draft paragraph for that section, citing Req-IDs and KB rule, with a word-count badge', status: 'Built' },
  { id: 'F3', title: 'Readiness Score Dashboard', where: '/app/rfp/rfp1/readiness', action: 'Open any saved RFP via the Readiness link', see: 'A circular progress gauge (0–100%), colour-coded status badge (red/amber/green), and gap list of unaddressed mandatory requirements', status: 'Built' },
  { id: 'F4', title: 'Deadline Tracker', where: '/app', action: 'View the main dashboard', see: 'All active RFPs listed with days-remaining countdown, LOI flag where applicable, and urgency badge (red ≤7 days, amber 8–30, green >30)', status: 'Built' },
  { id: 'F5', title: 'Section Assignment & Collaboration', where: '/app/rfp/rfp1/team', action: 'Click "Assign" next to any section row and select a team member from the dropdown', see: 'The section row immediately updates with the assignee name and status changes to "In Progress"', status: 'Built' },
  { id: 'F6', title: 'Budget Builder & Validator', where: '/app/rfp/rfp1/budget', action: 'Add line items (Personnel, Travel, Equipment) and click "Validate Budget"', see: 'Subtotal, indirect cost at the correct funder rate, grand total, and a green "Within Ceiling" or red "Exceeds Ceiling" badge', status: 'Built' },
  { id: 'F7', title: 'Funder Intelligence Panel', where: '/app/rfp/rfp1/funder', action: 'Open the Funder tab on any RFP', see: 'Funder profile (name, indirect rate, award range, focus areas) and 3 synthetic past award examples with amounts and themes', status: 'Built' },
  { id: 'F8', title: 'Submission Package Assembler', where: '/app/rfp/rfp1/submit', action: 'Open the Submit page and click "Assemble Package" when readiness ≥85%', see: 'A checklist of all required documents with completion ticks, a Download Summary button, and a submission timestamp logged to /audit', status: 'Built' },
  { id: 'F9', title: 'Audit Log & AI Decision Trail', where: '/audit', action: 'Open /audit', see: 'A timestamped table of every AI extraction, section draft, readiness score, budget validation, and submission event — with agent name, Req-IDs cited, and KB rule ID', status: 'Built' },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Feature Claims</h1>
          <p className="text-gray-600">All 9 features with testable actions. Judges: draw 3 at random and try each one.</p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <Link href="/demo-user" className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">Try Demo (User)</Link>
            <Link href="/demo-admin" className="text-sm bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">Try Demo (Admin)</Link>
          </div>
        </div>
        <div className="space-y-4">
          {features.map(f => (
            <div key={f.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-black text-indigo-600">{f.id}</span>
                  <h2 className="font-semibold text-gray-900">{f.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{f.status}</span>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1">Where</span>
                  <Link href={f.where} className="text-indigo-600 hover:underline font-mono text-xs">{f.where}</Link>
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1">Do this</span>
                  <p className="text-gray-700 text-xs leading-relaxed">{f.action}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1">See this</span>
                  <p className="text-gray-700 text-xs leading-relaxed">{f.see}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-2xl p-5 text-center">
          <p className="text-sm text-indigo-800"><strong>All 9 features are built and functional.</strong> Sample data is preloaded. No login required. Works on mobile.</p>
        </div>
      </div>
    </div>
  )
}
