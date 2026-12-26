'use client'
import { useParams, useRouter } from 'next/navigation'
import { useRFP, useRequirements, useSections, useStore, useReadinessScore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { useState } from 'react'
import { Loader2, Zap, CheckCircle, AlertTriangle, Clock, ChevronRight } from 'lucide-react'
import { AuditEntry, Section } from '@/lib/types'

const STATUS_STYLES = {
  unaddressed: 'bg-gray-100 text-gray-600',
  in_progress: 'bg-amber-100 text-amber-700',
  complete: 'bg-green-100 text-green-700',
}

export default function DraftPage() {
  const params = useParams()
  const id = params.id as string
  const rfp = useRFP(id)
  const requirements = useRequirements(id)
  const sections = useSections(id)
  const { state, dispatch } = useStore()
  const { score, status } = useReadinessScore(id)
  const router = useRouter()

  const [drafting, setDrafting] = useState<string | null>(null)
  const [pendingDraft, setPendingDraft] = useState<{ sectionName: string; draft: string; wordCount: number; reqIds: string[]; kbRule: string } | null>(null)

  if (!rfp) return <div className="p-8 text-center text-gray-500">RFP not found. <Link href="/app" className="text-indigo-600">Go back</Link></div>

  const sections_by_name = [...new Set(requirements.map(r => r.section))]

  async function draftSection(sectionName: string) {
    setDrafting(sectionName)
    const reqs = requirements.filter(r => r.section === sectionName)
    const existing = sections.find(s => s.rfp_id === id && s.section_name === sectionName)
    try {
      const res = await fetch('/api/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section_name: sectionName,
          word_limit: existing?.word_limit || reqs[0]?.word_limit || 400,
          req_ids: reqs.map(r => r.req_id),
          requirements: reqs.map(r => ({ req_id: r.req_id, text: r.text })),
          funder_type: rfp?.funder_type,
          org_name: 'GrantPilot Demo NGO',
        }),
      })
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error)
      setPendingDraft({ sectionName, draft: data.draft_text, wordCount: data.word_count, reqIds: data.req_ids_addressed || reqs.map(r => r.req_id), kbRule: data.kb_rule || 'KB-02' })
    } catch (e) {
      alert('Draft failed: ' + String(e))
    } finally {
      setDrafting(null)
    }
  }

  function acceptDraft() {
    if (!pendingDraft) return
    const existing = sections.find(s => s.rfp_id === id && s.section_name === pendingDraft.sectionName)
    if (existing) {
      dispatch({ type: 'UPDATE_SECTION', payload: { id: existing.id, draft_text: pendingDraft.draft, word_count: pendingDraft.wordCount, status: 'complete' } })
    } else {
      const sec: Section = { id: `sec_${Date.now()}`, rfp_id: id, section_name: pendingDraft.sectionName, draft_text: pendingDraft.draft, word_count: pendingDraft.wordCount, word_limit: 400, assignee: state.currentUser.name, status: 'complete' }
      dispatch({ type: 'ADD_SECTION', payload: sec })
    }
    pendingDraft.reqIds.forEach(reqId => {
      const req = requirements.find(r => r.req_id === reqId)
      if (req) dispatch({ type: 'UPDATE_REQUIREMENT', payload: { id: req.id, status: 'complete' } })
    })
    const audit: AuditEntry = { id: `audit_${Date.now()}`, event_type: 'section_draft', rfp_id: id, req_ids: pendingDraft.reqIds, agent_name: 'Agent B — Section Drafter', input_summary: `${pendingDraft.sectionName}, ${rfp?.funder_type}`, output_summary: `${pendingDraft.wordCount} words. Accepted by ${state.currentUser.name}.`, score: null, kb_rule: pendingDraft.kbRule, timestamp: new Date().toISOString() }
    dispatch({ type: 'ADD_AUDIT', payload: audit })
    setPendingDraft(null)
  }

  const scoreColor = { red: 'text-red-600', amber: 'text-amber-600', green: 'text-green-600' }[status]
  const scoreBarColor = { red: 'bg-red-500', amber: 'bg-amber-500', green: 'bg-green-500' }[status]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Link href="/app" className="hover:text-indigo-600">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">{rfp.title}</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">{rfp.title}</h1>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{rfp.funder_name}</span>
              {rfp.loi_required && <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full font-medium">LOI Required</span>}
              <span className="text-xs text-gray-500">Deadline: {new Date(rfp.deadline).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Link href={`/app/rfp/${id}/readiness`} className="text-sm bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">Readiness</Link>
            <Link href={`/app/rfp/${id}/team`} className="text-sm bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">Team</Link>
            <Link href={`/app/rfp/${id}/budget`} className="text-sm bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">Budget</Link>
            <Link href={`/app/rfp/${id}/funder`} className="text-sm bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">Funder</Link>
            <Link href={`/app/rfp/${id}/submit`} className="text-sm bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Submit</Link>
          </div>
        </div>

        {/* Readiness bar */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6 flex items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-700">Proposal Readiness</span>
              <span className={`text-sm font-bold ${scoreColor}`}>{score}% {score >= 85 ? '✅ Ready to Submit' : score >= 60 ? '⚠️ In Progress' : '🔴 Not Ready'}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div className={`h-2.5 rounded-full transition-all ${scoreBarColor}`} style={{ width: `${score}%` }} />
            </div>
          </div>
          <Link href={`/app/rfp/${id}/readiness`} className="text-sm text-indigo-600 hover:underline whitespace-nowrap">View details →</Link>
        </div>

        {/* Pending Draft Review */}
        {pendingDraft && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 mb-6">
            <div className="flex items-center gap-2 text-amber-800 font-semibold mb-2">
              <AlertTriangle className="w-5 h-5" /> AI-generated content — Review before accepting
            </div>
            <p className="text-xs text-amber-700 mb-3">Section: <strong>{pendingDraft.sectionName}</strong> · {pendingDraft.wordCount} words · Addresses: {pendingDraft.reqIds.join(', ')}</p>
            <div className="bg-white rounded-xl p-4 text-sm text-gray-800 leading-relaxed mb-4 max-h-48 overflow-y-auto border border-amber-200">{pendingDraft.draft}</div>
            <div className="flex gap-3">
              <button onClick={acceptDraft} className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium text-sm">
                <CheckCircle className="w-4 h-4" /> Accept Draft
              </button>
              <button onClick={() => setPendingDraft(null)} className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm">Revise / Discard</button>
            </div>
          </div>
        )}

        {/* Compliance Matrix */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Compliance Matrix — {requirements.length} Requirements</h2>
            <span className="text-xs text-gray-500">{requirements.filter(r => r.mandatory).length} mandatory · {requirements.filter(r => r.status === 'complete').length} complete</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                  <th className="px-4 py-3 text-left w-16">Req-ID</th>
                  <th className="px-4 py-3 text-left">Requirement</th>
                  <th className="px-4 py-3 text-left w-20">Mandatory</th>
                  <th className="px-4 py-3 text-left w-36">Section</th>
                  <th className="px-4 py-3 text-left w-20">Words</th>
                  <th className="px-4 py-3 text-left w-24">Status</th>
                  <th className="px-4 py-3 text-left w-24">Assignee</th>
                  <th className="px-4 py-3 text-left w-28">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {requirements.map(req => {
                  const sec = sections.find(s => s.section_name === req.section && s.rfp_id === id)
                  return (
                    <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-gray-600 font-medium">{req.req_id}</td>
                      <td className="px-4 py-3 text-gray-800 text-xs leading-relaxed max-w-xs">{req.text}</td>
                      <td className="px-4 py-3">{req.mandatory ? <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full font-medium">Yes</span> : <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">No</span>}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{req.section}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{req.word_limit || '—'}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_STYLES[req.status]}`}>{req.status.replace('_',' ')}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-600">{req.assignee || <span className="text-gray-300">—</span>}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => draftSection(req.section)} disabled={!!drafting}
                          className="flex items-center gap-1 text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors font-medium disabled:opacity-50">
                          {drafting === req.section ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                          Draft with AI
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sections with drafts */}
        {sections.filter(s => s.rfp_id === id && s.draft_text).length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Drafted Sections</h2>
            <div className="space-y-4">
              {sections.filter(s => s.rfp_id === id && s.draft_text).map(sec => (
                <div key={sec.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <h3 className="font-semibold text-gray-900">{sec.section_name}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {sec.word_count} / {sec.word_limit} words
                      {sec.word_count > sec.word_limit * 1.1 && <span className="text-red-600 font-medium ml-1">⚠ Over limit</span>}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">{sec.draft_text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
