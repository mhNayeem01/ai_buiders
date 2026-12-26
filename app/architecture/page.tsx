import Navbar from '@/components/Navbar'
import { Code2 } from 'lucide-react'

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3"><Code2 className="w-8 h-8 text-indigo-600" /> Architecture</h1>
          <p className="text-gray-600">System design, tech stack, agent flow, and known AI limits.</p>
        </div>

        {/* System Diagram */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">System Diagram (ASCII)</h2>
          <pre className="bg-gray-50 rounded-xl p-5 text-xs font-mono text-gray-700 overflow-x-auto leading-relaxed">{`
┌─────────────────────────────────────────────────────────────────┐
│                        GrantPilot                               │
│                   AI Grant Automation                            │
├─────────────────────────────────────────────────────────────────┤
│  FRONTEND (Next.js 14 App Router + TypeScript + Tailwind CSS)   │
│                                                                  │
│  ┌─────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │
│  │ Landing │  │Dashboard │  │ RFP View │  │ /features      │  │
│  │  /      │  │  /app    │  │ /app/rfp │  │ /audit /admin  │  │
│  └─────────┘  └──────────┘  └──────────┘  └────────────────┘  │
│                                                                  │
│  React Context (StoreProvider) ←→ localStorage                  │
├─────────────────────────────────────────────────────────────────┤
│  API LAYER (Next.js API Routes — Vercel Serverless)             │
│                                                                  │
│  POST /api/rfp/extract    →  Agent A — RFP Extractor            │
│  POST /api/draft          →  Agent B — Section Drafter          │
│  POST /api/budget/validate →  Agent D — Budget Validator        │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  AI AGENTS (Anthropic Claude claude-sonnet-4-6)                 │
│                                                                  │
│  Agent A │ Read rfp.raw_text │ Write requirements │ Max 20 reqs │
│  Agent B │ Read reqs+secs   │ Write draft_text   │ 200-600 wds │
│  Agent C │ Read reqs+secs   │ Read-only          │ Score 0-100 │
│  Agent D │ Read budget+fndr │ Read-only          │ Validate $$ │
│                                                                  │
│  All agents: schema validated → audit logged → human approved   │
├─────────────────────────────────────────────────────────────────┤
│  KNOWLEDGE BASE (KB-01 to KB-07) — prepended to all AI calls   │
│                                                                  │
│  KB-01 Compliance Matrix  KB-02 Readiness Score Formula         │
│  KB-03 Indirect Rates     KB-04 Budget Ceiling Rule             │
│  KB-05 Page Defaults      KB-06 LOI Detection                   │
│  KB-07 Co-applicant Rule                                        │
├─────────────────────────────────────────────────────────────────┤
│  STORAGE                                                         │
│  Demo: Browser localStorage (client-side React state)           │
│  Production: AWS ap-south-1 (Bangladesh) · RDS PostgreSQL       │
│  Audit: Append-only table · No AI decision can be deleted       │
└─────────────────────────────────────────────────────────────────┘
`}</pre>
        </div>

        {/* Tech Stack */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Tech Stack</h2>
            <div className="space-y-3">
              {[
                { layer: 'Framework', tech: 'Next.js 14 (App Router)', reason: 'SSR + API routes in one codebase' },
                { layer: 'Language', tech: 'TypeScript', reason: 'Type-safe AI output schemas' },
                { layer: 'Styling', tech: 'Tailwind CSS', reason: 'Rapid beautiful UI without CSS files' },
                { layer: 'Icons', tech: 'Lucide React', reason: 'Consistent icon library' },
                { layer: 'State', tech: 'React Context + localStorage', reason: 'No DB needed for demo; persistent across tabs' },
                { layer: 'AI', tech: 'Anthropic SDK (claude-sonnet-4-6)', reason: 'Best-in-class instruction following' },
                { layer: 'Deployment', tech: 'Vercel', reason: 'Zero-config Next.js deployment, global CDN' },
              ].map(t => (
                <div key={t.layer} className="flex gap-3 py-1.5 border-b border-gray-50 last:border-0">
                  <span className="text-xs text-gray-500 w-20 shrink-0">{t.layer}</span>
                  <div>
                    <span className="text-xs font-semibold text-gray-900">{t.tech}</span>
                    <span className="text-xs text-gray-400 block">{t.reason}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Known AI Limits */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Known AI Limits</h2>
            <div className="space-y-3">
              {[
                { limit: 'Hallucination', desc: 'AI may extract requirements not present in the RFP. Always verify against the original document.' },
                { limit: 'PDF Parsing', desc: 'Cannot parse scanned PDFs. User must paste text manually.' },
                { limit: 'Word Count', desc: 'AI word counts are approximate. Manual review recommended before submission.' },
                { limit: 'Legal Advice', desc: 'GrantPilot does not replace legal, compliance, or financial review by qualified professionals.' },
                { limit: 'Funder Rules', desc: 'Funder-specific requirements may change. Always check the latest RFP guidelines.' },
                { limit: 'Language', desc: 'AI drafts in English. Bengali RFP ingestion supported; Bengali drafting limited.' },
              ].map(l => (
                <div key={l.limit} className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <span className="text-xs font-bold text-amber-800 block mb-1">{l.limit}</span>
                  <span className="text-xs text-amber-700">{l.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Flow */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Agent Flow & Harness Rules</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { agent: 'Agent A — RFP Extractor', color: 'border-blue-200 bg-blue-50', items: ['Input: raw_text (max 8K tokens)', 'Output: compliance matrix JSON', 'Validation: schema check before DB write', 'Fallback: "Extraction incomplete" message', 'Log: event_type = rfp_extraction'] },
              { agent: 'Agent B — Section Drafter', color: 'border-purple-200 bg-purple-50', items: ['Input: section, reqs, KB rules', 'Output: 200–600 word draft JSON', 'Human approval: Accept/Revise button required', 'Retry once if word count out of range', 'Log: event_type = section_draft'] },
              { agent: 'Agent C — Readiness Scorer', color: 'border-green-200 bg-green-50', items: ['Input: all reqs + sections (read-only)', 'Output: score 0–100, status, gaps list', 'No write access to any table', 'Max 3 rounds per RFP per session', 'Log: event_type = readiness_score'] },
              { agent: 'Agent D — Budget Validator', color: 'border-orange-200 bg-orange-50', items: ['Input: budget items, funder type, ceiling', 'Output: subtotal, indirect, total, status', 'No write access — read-only', 'Applies KB-03 indirect rates automatically', 'Log: event_type = budget_validation'] },
            ].map(a => (
              <div key={a.agent} className={`border ${a.color} rounded-xl p-4`}>
                <h3 className="text-sm font-bold text-gray-900 mb-2">{a.agent}</h3>
                <ul className="space-y-1">
                  {a.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><span className="text-gray-400 mt-0.5">→</span>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-600 font-medium">Global harness rules: Every AI output validated against schema before DB write · Max 10 AI calls/session · ANTHROPIC_API_KEY in .env.local only · Prompt caching (cache_control: ephemeral) on KB and system prompt sections · audit_log is append-only</p>
          </div>
        </div>
      </div>
    </div>
  )
}
