import Navbar from '@/components/Navbar'
import { Database } from 'lucide-react'

export default function DataPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3"><Database className="w-8 h-8 text-indigo-600" /> Data Model & Governance</h1>
          <p className="text-gray-600">Schema, lineage, retention policy, and data location.</p>
        </div>

        <div className="grid gap-6">
          {/* Schema */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Data Model — 7 Tables</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { table: 'rfps', fields: 'id, title, funder_name, funder_type, raw_text, deadline, budget_ceiling, page_limit, loi_required, loi_deadline, status, created_at' },
                { table: 'requirements', fields: 'id, rfp_id, req_id, text, mandatory, section, word_limit, status, assignee' },
                { table: 'sections', fields: 'id, rfp_id, section_name, draft_text, word_count, word_limit, assignee, status' },
                { table: 'budget_items', fields: 'id, rfp_id, category, description, amount' },
                { table: 'team_members', fields: 'id, name, role' },
                { table: 'audit_log', fields: 'id, event_type, rfp_id, req_ids (JSON), agent_name, input_summary, output_summary, score, kb_rule, timestamp' },
                { table: 'funders', fields: 'id, name, funder_type, indirect_rate, min_award, max_award, focus_areas (JSON), past_awards (JSON)' },
              ].map(t => (
                <div key={t.table} className="bg-gray-50 rounded-xl p-4">
                  <div className="font-mono text-sm font-bold text-indigo-700 mb-2">{t.table}</div>
                  <div className="text-xs text-gray-600 font-mono leading-relaxed">{t.fields}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Data Sources */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Data Sources & Lineage</h2>
            <div className="space-y-3">
              {[
                { source: 'User Input', lineage: 'RFP text → Agent A extraction → requirements table → Agent B drafting → sections table', retention: 'Session' },
                { source: 'Claude AI (Agent A)', lineage: 'RFP text → compliance matrix JSON → requirements table', retention: 'Permanent (audit)' },
                { source: 'Claude AI (Agent B)', lineage: 'Requirements + KB rules → draft text → sections table', retention: 'Permanent' },
                { source: 'Claude AI (Agent C)', lineage: 'Requirements + sections → readiness score → audit_log', retention: 'Permanent (audit)' },
                { source: 'Seed Data', lineage: 'Hard-coded synthetic records → loaded on first visit', retention: 'Session' },
                { source: 'Knowledge Base', lineage: 'Hard-coded KB-01 to KB-07 rules → prepended to AI prompts', retention: 'Build-time' },
              ].map(d => (
                <div key={d.source} className="flex gap-4 py-2 border-b border-gray-50 last:border-0">
                  <span className="text-xs font-semibold text-gray-700 w-36 shrink-0">{d.source}</span>
                  <span className="text-xs text-gray-600 flex-1">{d.lineage}</span>
                  <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full shrink-0 h-fit">{d.retention}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Retention & Location */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Retention Policy</h2>
              <div className="space-y-3 text-sm">
                {[
                  ['Demo Data', 'Session-scoped. Cleared on browser refresh.'],
                  ['Audit Log', 'Permanent. Append-only. Admin cannot delete.'],
                  ['User Data', 'Until admin deletes from /admin panel.'],
                  ['AI Outputs', 'Stored with full audit trail for accountability.'],
                  ['API Keys', 'Never stored in app. .env.local server-side only.'],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <span className="font-medium text-gray-700 w-28 shrink-0 text-xs">{k}</span>
                    <span className="text-xs text-gray-600">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Data Location by Market</h2>
              <div className="space-y-3">
                {[
                  { market: '🇧🇩 Bangladesh', location: 'AWS ap-south-1 (Mumbai)', law: 'Bangladesh Data Protection Act 2023' },
                  { market: '🇰🇪 Kenya', location: 'AWS af-south-1 (Cape Town)', law: 'Kenya Data Protection Act 2019' },
                  { market: '🇮🇳 India', location: 'AWS ap-south-1 (Mumbai)', law: 'DPDP Act 2023' },
                  { market: '🇬🇧 United Kingdom', location: 'AWS eu-west-2 (London)', law: 'UK GDPR / Data Protection Act 2018' },
                ].map(m => (
                  <div key={m.market} className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">{m.market}</div>
                    <div className="text-xs text-gray-600">{m.location}</div>
                    <div className="text-xs text-gray-400">{m.law}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
