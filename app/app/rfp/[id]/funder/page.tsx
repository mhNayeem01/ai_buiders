'use client'
import { useParams } from 'next/navigation'
import { useRFP, useStore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function FunderPage() {
  const { id } = useParams() as { id: string }
  const rfp = useRFP(id)
  const { state } = useStore()
  const funder = state.funders.find(f => f.funder_type === rfp?.funder_type)

  if (!rfp || !funder) return <div className="p-8 text-center text-gray-500">Not found. <Link href="/app" className="text-indigo-600">Go back</Link></div>

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Funder Intelligence (F7)</h1>
            <p className="text-gray-600 text-sm mt-1">{rfp.title}</p>
          </div>
          <Link href={`/app/rfp/${id}/draft`} className="text-sm text-indigo-600 hover:underline">← Back to Draft</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">{funder.name} Profile</h2>
            <div className="space-y-3">
              {[
                { label: 'Funder Type', value: funder.funder_type },
                { label: 'Indirect Cost Rate', value: `${funder.indirect_rate}%` },
                { label: 'Typical Award Range', value: `$${funder.min_award.toLocaleString()} – $${funder.max_award.toLocaleString()}` },
              ].map(r => (
                <div key={r.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-500">{r.label}</span>
                  <span className="text-sm font-semibold text-gray-900">{r.value}</span>
                </div>
              ))}
              <div>
                <span className="text-sm text-gray-500 block mb-2">Focus Areas</span>
                <div className="flex flex-wrap gap-2">
                  {funder.focus_areas.map(a => <span key={a} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">{a}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Past Awards (Synthetic Examples)</h2>
            <div className="space-y-4">
              {funder.past_awards.map((a, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-medium text-gray-900 flex-1 pr-2">{a.title}</h3>
                    <span className="text-sm font-bold text-green-600 shrink-0">${a.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{a.theme}</span>
                    <span className="text-xs text-gray-400">{a.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
          <strong>KB-03:</strong> {funder.name} indirect cost rate is <strong>{funder.indirect_rate}%</strong> of direct costs. This is applied automatically in the Budget Builder.
        </div>
      </div>
    </div>
  )
}
