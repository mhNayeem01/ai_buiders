'use client'
import { useStore, daysUntil, useReadinessScore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { Plus, Clock, AlertCircle, CheckCircle, FileText } from 'lucide-react'

function RFPCard({ rfp }: { rfp: import('@/lib/types').RFP }) {
  const days = daysUntil(rfp.deadline)
  const { score, status } = useReadinessScore(rfp.id)
  const urgency = days <= 7 ? 'red' : days <= 30 ? 'amber' : 'green'
  const urgencyClass = { red: 'bg-red-100 text-red-700', amber: 'bg-amber-100 text-amber-700', green: 'bg-green-100 text-green-700' }[urgency]
  const scoreClass = { red: 'text-red-600', amber: 'text-amber-600', green: 'text-green-600' }[status]
  const scoreBar = { red: 'bg-red-500', amber: 'bg-amber-500', green: 'bg-green-500' }[status]

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate text-sm mb-1">{rfp.title}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{rfp.funder_name}</span>
            {rfp.loi_required && <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full font-medium">LOI Required</span>}
            {days < 0 && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">DEADLINE PASSED</span>}
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-semibold ml-2 shrink-0 ${urgencyClass}`}>
          {days < 0 ? 'Expired' : days === 0 ? 'Today!' : `${days}d left`}
        </span>
      </div>
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-500">Readiness</span>
          <span className={`text-xs font-bold ${scoreClass}`}>{score}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div className={`h-2 rounded-full transition-all ${scoreBar}`} style={{ width: `${score}%` }} />
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
        <span>Ceiling: {rfp.budget_ceiling ? `$${rfp.budget_ceiling.toLocaleString()}` : 'Not stated'}</span>
        <span>Deadline: {new Date(rfp.deadline).toLocaleDateString()}</span>
      </div>
      <div className="flex gap-2">
        <Link href={`/app/rfp/${rfp.id}/draft`} className="flex-1 text-center text-xs bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">Open</Link>
        <Link href={`/app/rfp/${rfp.id}/readiness`} className="flex-1 text-center text-xs bg-gray-50 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium">Readiness</Link>
        <Link href={`/app/rfp/${rfp.id}/budget`} className="flex-1 text-center text-xs bg-gray-50 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium">Budget</Link>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { state } = useStore()
  const active = state.rfps.filter(r => r.status !== 'submitted')
  const urgent = active.filter(r => daysUntil(r.deadline) <= 7 && daysUntil(r.deadline) >= 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Grant Dashboard</h1>
            <p className="text-gray-600 text-sm mt-1">Welcome back, {state.currentUser.name} · {state.currentUser.role}</p>
          </div>
          <Link href="/app/rfp/new" className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors font-medium text-sm shadow-sm">
            <Plus className="w-4 h-4" /> New RFP
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active RFPs', value: active.length, icon: FileText, color: 'text-blue-600 bg-blue-50' },
            { label: 'Urgent (≤7 days)', value: urgent.length, icon: AlertCircle, color: 'text-red-600 bg-red-50' },
            { label: 'Team Members', value: state.teamMembers.length, icon: Clock, color: 'text-purple-600 bg-purple-50' },
            { label: 'AI Decisions Logged', value: state.auditLog.length, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3 shadow-sm">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                <div className="text-xs text-gray-500">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* RFP Grid */}
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Proposals</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {active.map(rfp => <RFPCard key={rfp.id} rfp={rfp} />)}
          <Link href="/app/rfp/new" className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all group min-h-[200px]">
            <Plus className="w-10 h-10 text-gray-300 group-hover:text-indigo-500 mb-2 transition-colors" />
            <span className="text-sm text-gray-400 group-hover:text-indigo-600 font-medium transition-colors">Add New RFP</span>
          </Link>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {state.teamMembers.map(m => (
              <div key={m.id} className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                  {m.name[0]}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{m.name}</div>
                  <div className="text-xs text-gray-500 truncate">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
