'use client'
import { useParams, useRouter } from 'next/navigation'
import { useRFP, useRequirements, useSections, useBudgetItems, useReadinessScore, useStore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { useState } from 'react'
import { CheckCircle, AlertCircle, Package, Download } from 'lucide-react'
import { AuditEntry } from '@/lib/types'

export default function SubmitPage() {
  const { id } = useParams() as { id: string }
  const rfp = useRFP(id)
  const requirements = useRequirements(id)
  const sections = useSections(id)
  const budgetItems = useBudgetItems(id)
  const { score, status } = useReadinessScore(id)
  const { state, dispatch } = useStore()
  const router = useRouter()
  const [submitted, setSubmitted] = useState(false)
  const [confirming, setConfirming] = useState(false)

  if (!rfp) return <div className="p-8 text-center text-gray-500">Not found. <Link href="/app" className="text-indigo-600">Go back</Link></div>

  const docChecklist = [
    { item: 'Compliance Matrix', done: requirements.length > 0 },
    { item: 'Problem Statement', done: sections.some(s => s.section_name === 'Problem Statement' && s.status === 'complete') },
    { item: 'Methodology', done: sections.some(s => s.section_name === 'Methodology' && s.status === 'complete') },
    { item: 'Budget Narrative', done: budgetItems.length > 0 },
    { item: 'Evaluation Plan', done: sections.some(s => s.section_name === 'Evaluation Plan' && s.status === 'complete') },
    { item: 'Org Capacity', done: sections.some(s => s.section_name === 'Org Capacity' && s.status === 'complete') },
    ...(rfp.loi_required ? [{ item: 'Partnership Agreement', done: false }] : []),
  ]

  function handleSubmit() {
    if (!confirming) { setConfirming(true); return }
    const audit: AuditEntry = { id: `audit_${Date.now()}`, event_type: 'submission', rfp_id: id, req_ids: requirements.filter(r => r.status === 'complete').map(r => r.req_id), agent_name: 'Submission System', input_summary: `${rfp.title} — readiness ${score}%`, output_summary: `Package assembled by ${state.currentUser.name}. ${docChecklist.filter(d => d.done).length}/${docChecklist.length} documents complete.`, score, kb_rule: 'KB-02', timestamp: new Date().toISOString() }
    dispatch({ type: 'ADD_AUDIT', payload: audit })
    setSubmitted(true)
  }

  const scoreColor = { red: 'text-red-600', amber: 'text-amber-600', green: 'text-green-600' }[status]
  const canSubmit = score >= 85

  if (submitted) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Package Assembled!</h2>
        <p className="text-gray-600 mb-2">Submission logged at {new Date().toLocaleString()}</p>
        <p className="text-sm text-gray-500 mb-6">All decisions recorded to <Link href="/audit" className="text-indigo-600 hover:underline">/audit</Link>. Readiness: {score}%</p>
        <Link href="/app" className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors font-medium">Back to Dashboard</Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Submission Package (F8)</h1>
          <p className="text-gray-600 text-sm mt-1">{rfp.title}</p>
        </div>

        {/* Readiness check */}
        <div className={`rounded-2xl border p-5 mb-5 ${canSubmit ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
          <div className={`flex items-center gap-2 font-semibold text-lg mb-1 ${canSubmit ? 'text-green-700' : 'text-amber-700'}`}>
            {canSubmit ? <CheckCircle className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
            Readiness Score: <span className={scoreColor}>{score}%</span>
          </div>
          <p className="text-sm text-gray-600">{canSubmit ? 'Your proposal meets the 85% readiness threshold. Ready to assemble the submission package.' : `Readiness is below 85%. Complete more requirements before submitting. ${Math.ceil(requirements.filter(r => r.mandatory).length * 0.85) - requirements.filter(r => r.mandatory && r.status === 'complete').length} more mandatory requirements needed.`}</p>
        </div>

        {/* Document checklist */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
          <h2 className="font-semibold text-gray-900 mb-4">Document Checklist</h2>
          <div className="space-y-3">
            {docChecklist.map(d => (
              <div key={d.item} className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${d.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {d.done ? <CheckCircle className="w-4 h-4" /> : <span className="text-xs">○</span>}
                </div>
                <span className={`text-sm ${d.done ? 'text-gray-900' : 'text-gray-400'}`}>{d.item}</span>
                <span className={`ml-auto text-xs font-medium ${d.done ? 'text-green-600' : 'text-gray-400'}`}>{d.done ? 'Complete' : 'Incomplete'}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-600">Documents complete: <strong>{docChecklist.filter(d => d.done).length}/{docChecklist.length}</strong></span>
            <button className="flex items-center gap-1.5 text-sm text-indigo-600 hover:underline">
              <Download className="w-4 h-4" /> Download Summary PDF
            </button>
          </div>
        </div>

        {/* Submit button */}
        <button onClick={handleSubmit} disabled={!canSubmit && !confirming}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-lg transition-all shadow-sm ${canSubmit ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
          <Package className="w-5 h-5" />
          {confirming ? 'Click again to confirm submission' : 'Assemble Package'}
        </button>
        {!canSubmit && <p className="text-center text-xs text-gray-400 mt-2">Complete more requirements to enable submission (need ≥85%)</p>}

        <div className="mt-5 text-center">
          <Link href={`/app/rfp/${id}/draft`} className="text-sm text-indigo-600 hover:underline">← Back to Compliance Matrix</Link>
        </div>
      </div>
    </div>
  )
}
