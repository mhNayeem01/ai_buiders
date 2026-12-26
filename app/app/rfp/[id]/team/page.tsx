'use client'
import { useParams } from 'next/navigation'
import { useRFP, useRequirements, useStore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function TeamPage() {
  const { id } = useParams() as { id: string }
  const rfp = useRFP(id)
  const requirements = useRequirements(id)
  const { state, dispatch } = useStore()

  if (!rfp) return <div className="p-8 text-center text-gray-500">RFP not found. <Link href="/app" className="text-indigo-600">Go back</Link></div>

  function assign(reqId: string, name: string) {
    const req = requirements.find(r => r.id === reqId)
    if (!req) return
    dispatch({ type: 'UPDATE_REQUIREMENT', payload: { id: reqId, assignee: name, status: name ? 'in_progress' : 'unaddressed' } })
  }

  const sections = [...new Set(requirements.map(r => r.section))]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Section Assignment (F5)</h1>
            <p className="text-gray-600 text-sm mt-1">{rfp.title} · Assign sections to team members</p>
          </div>
          <Link href={`/app/rfp/${id}/draft`} className="text-sm text-indigo-600 hover:underline">← Back to Compliance Matrix</Link>
        </div>

        {/* Team overview */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <h2 className="font-semibold text-gray-900 mb-3">Team Members</h2>
          <div className="flex flex-wrap gap-3">
            {state.teamMembers.map(m => {
              const count = requirements.filter(r => r.assignee === m.name).length
              return (
                <div key={m.id} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-100">
                  <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm font-bold">{m.name[0]}</div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{m.name}</div>
                    <div className="text-xs text-gray-500">{m.role} · {count} assigned</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Assignment table */}
        {sections.map(sectionName => (
          <div key={sectionName} className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
            <div className="px-5 py-3.5 bg-gray-50 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">{sectionName}</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {requirements.filter(r => r.section === sectionName).map(req => (
                <div key={req.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/50 transition-colors">
                  <span className="text-xs font-mono text-gray-500 w-12 shrink-0">{req.req_id}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 truncate">{req.text}</p>
                    {req.mandatory && <span className="text-xs text-red-600 font-medium">Mandatory</span>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select value={req.assignee} onChange={e => assign(req.id, e.target.value)}
                      className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                      <option value="">Unassigned</option>
                      {state.teamMembers.map(m => <option key={m.id} value={m.name}>{m.name} — {m.role}</option>)}
                    </select>
                    {req.assignee && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${req.status === 'complete' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {req.status === 'complete' ? 'Complete' : 'In Progress'}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
