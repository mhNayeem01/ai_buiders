'use client'
import { useState } from 'react'
import { useStore } from '@/lib/store'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { RFP, Requirement, AuditEntry, FunderType } from '@/lib/types'
import { FileText, Loader2, Zap, AlertCircle } from 'lucide-react'

const FUNDERS: FunderType[] = ['USAID','UN','FCDO','WorldBank','Gates','Other']

export default function NewRFP() {
  const { dispatch } = useStore()
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [funder, setFunder] = useState<FunderType>('USAID')
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleExtract() {
    if (!title.trim() || !text.trim() || text.length < 100) {
      setError('Please enter a title and at least 100 characters of RFP text.')
      return
    }
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/rfp/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, funder_type: funder }),
      })
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error || 'Extraction failed')

      const rfpId = `rfp_${Date.now()}`
      const rfp: RFP = {
        id: rfpId, title, funder_name: data.funder_name || funder, funder_type: funder,
        raw_text: text,
        deadline: data.deadline || new Date(Date.now() + 30 * 86400000).toISOString(),
        budget_ceiling: data.budget_ceiling, page_limit: 15,
        loi_required: data.loi_required || false,
        loi_deadline: data.loi_required ? new Date(Date.now() + 1 * 86400000).toISOString() : null,
        status: 'active', created_at: new Date().toISOString(),
      }
      dispatch({ type: 'ADD_RFP', payload: rfp })

      const requirements: Requirement[] = (data.requirements || []).map((r: { req_id: string; text: string; mandatory: boolean; section: string; word_limit: number | null }, i: number) => ({
        id: `req_${rfpId}_${i}`, rfp_id: rfpId,
        req_id: r.req_id, text: r.text, mandatory: r.mandatory,
        section: r.section, word_limit: r.word_limit, status: 'unaddressed', assignee: '',
      }))
      dispatch({ type: 'SET_REQUIREMENTS', payload: { rfp_id: rfpId, requirements } })

      const audit: AuditEntry = {
        id: `audit_${Date.now()}`, event_type: 'rfp_extraction', rfp_id: rfpId,
        req_ids: requirements.map(r => r.req_id),
        agent_name: 'Agent A — RFP Extractor',
        input_summary: `${title} (${text.length} chars)`,
        output_summary: `Extracted ${requirements.length} requirements, ${requirements.filter(r => r.mandatory).length} mandatory.`,
        score: null, kb_rule: data.kb_rule || 'KB-01, KB-05', timestamp: new Date().toISOString(),
      }
      dispatch({ type: 'ADD_AUDIT', payload: audit })
      router.push(`/app/rfp/${rfpId}/draft`)
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-6 h-6 text-indigo-600" /> New RFP — Compliance Extraction</h1>
          <p className="text-gray-600 text-sm mt-1">Paste your RFP text. AI will extract all requirements and build a compliance matrix. (F1)</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">RFP Title *</label>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. USAID Bangladesh Climate Resilience Program"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Funder Type *</label>
            <select value={funder} onChange={e => setFunder(e.target.value as FunderType)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {FUNDERS.map(f => <option key={f} value={f}>{f} {f === 'USAID' ? '(26% indirect)' : f === 'UN' ? '(7% indirect)' : f === 'FCDO' ? '(15% indirect)' : f === 'WorldBank' ? '(13% indirect)' : f === 'Gates' ? '(0% indirect)' : '(15% indirect)'}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">RFP Text * (paste full text)</label>
            <textarea value={text} onChange={e => setText(e.target.value)} rows={12}
              placeholder="Paste the full RFP text here. The AI will extract all requirements, deadlines, budget ceiling, and LOI requirements automatically..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-mono" />
            <p className="text-xs text-gray-400 mt-1">{text.length} / 50,000 characters. Minimum 100.</p>
          </div>
          {error && (
            <div className="flex items-center gap-2 text-red-700 bg-red-50 rounded-xl px-4 py-3 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />{error}
            </div>
          )}
          <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
            <strong>No PDF?</strong> Copy-paste text from any RFP document. The AI handles the rest. If the funder name is not recognized above, select the closest funder type for correct indirect cost calculation.
          </div>
          <button onClick={handleExtract} disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors font-semibold disabled:opacity-60">
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Extracting Requirements...</> : <><Zap className="w-5 h-5" /> Extract Requirements with AI</>}
          </button>
        </div>
      </div>
    </div>
  )
}
