'use client'
import { useParams } from 'next/navigation'
import { useRFP, useRequirements, useReadinessScore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function ReadinessPage() {
  const { id } = useParams() as { id: string }
  const rfp = useRFP(id)
  const requirements = useRequirements(id)
  const { score, addressed, total, status } = useReadinessScore(id)
  const gaps = requirements.filter(r => r.mandatory && r.status !== 'complete')

  const circumference = 2 * Math.PI * 54
  const dash = circumference - (score / 100) * circumference
  const color = { red: '#ef4444', amber: '#f59e0b', green: '#22c55e' }[status]
  const label = { red: 'Not Ready', amber: 'In Progress', green: 'Ready to Submit' }[status]
  const bgColor = { red: 'bg-red-50 border-red-200', amber: 'bg-amber-50 border-amber-200', green: 'bg-green-50 border-green-200' }[status]
  const textColor = { red: 'text-red-700', amber: 'text-amber-700', green: 'text-green-700' }[status]

  if (!rfp) return <div className="p-8 text-center text-gray-500">RFP not found. <Link href="/app" className="text-indigo-600">Go back</Link></div>

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Readiness Score Dashboard (F3)</h1>
          <p className="text-gray-600 text-sm mt-1">{rfp.title} · {rfp.funder_name}</p>
        </div>

        {/* Score Gauge */}
        <div className={`bg-white rounded-2xl border-2 ${bgColor} shadow-sm p-8 mb-6 flex flex-col md:flex-row items-center gap-8`}>
          <div className="flex flex-col items-center">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="54" fill="none" stroke="#e5e7eb" strokeWidth="12" />
              <circle cx="70" cy="70" r="54" fill="none" stroke={color} strokeWidth="12"
                strokeDasharray={circumference} strokeDashoffset={dash}
                strokeLinecap="round" transform="rotate(-90 70 70)" style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
              <text x="70" y="68" textAnchor="middle" className="text-3xl font-bold" fill={color} style={{ fontSize: 28, fontWeight: 800 }}>{score}%</text>
              <text x="70" y="88" textAnchor="middle" fill="#6b7280" style={{ fontSize: 11 }}>{label}</text>
            </svg>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className={`inline-flex items-center gap-2 ${bgColor} ${textColor} border px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {status === 'green' ? '✅' : status === 'amber' ? '⚠️' : '🔴'} {label}
            </div>
            <p className="text-gray-600 text-sm mb-4">
              <strong>{addressed}</strong> of <strong>{total}</strong> mandatory requirements addressed. Need {Math.ceil(total * 0.85) - addressed > 0 ? Math.ceil(total * 0.85) - addressed : 0} more to reach 85% threshold.
            </p>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { label: 'Mandatory', value: total, color: 'text-gray-900' },
                { label: 'Addressed', value: addressed, color: 'text-green-600' },
                { label: 'Gaps', value: gaps.length, color: 'text-red-600' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-xl p-3 border border-gray-100">
                  <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gaps */}
        {gaps.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-bold">{gaps.length}</span>
              Unaddressed Mandatory Requirements (Gaps)
            </h2>
            <div className="space-y-3">
              {gaps.map(r => (
                <div key={r.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
                  <span className="text-xs font-mono font-bold text-red-700 shrink-0 mt-0.5">{r.req_id}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800">{r.text}</p>
                    <p className="text-xs text-gray-500 mt-1">Section: {r.section} · {r.word_limit ? `${r.word_limit} words` : 'No word limit'}</p>
                  </div>
                  <Link href={`/app/rfp/${id}/draft`} className="shrink-0 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors">Draft</Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full requirements list */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">All Requirements</h2>
          <div className="space-y-2">
            {requirements.map(r => (
              <div key={r.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${r.status === 'complete' ? 'bg-green-100 text-green-600' : r.status === 'in_progress' ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-400'}`}>
                  {r.status === 'complete' ? '✓' : r.status === 'in_progress' ? '…' : '○'}
                </span>
                <span className="text-xs font-mono text-gray-500 w-12 shrink-0">{r.req_id}</span>
                <span className="text-sm text-gray-700 flex-1 min-w-0 truncate">{r.text}</span>
                {r.mandatory && <span className="text-xs bg-red-50 text-red-600 px-1.5 py-0.5 rounded shrink-0">M</span>}
                <span className="text-xs text-gray-400 shrink-0">{r.section}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link href={`/app/rfp/${id}/draft`} className="text-sm text-indigo-600 hover:underline">← Back to Compliance Matrix</Link>
        </div>
      </div>
    </div>
  )
}
