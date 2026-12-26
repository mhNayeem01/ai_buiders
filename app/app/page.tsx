'use client'
import { useStore, daysUntil, useReadinessScore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { Plus, Clock, AlertCircle, CheckCircle, FileText, TrendingUp, Zap, ArrowRight } from 'lucide-react'

function RFPCard({ rfp }: { rfp: import('@/lib/types').RFP }) {
  const days = daysUntil(rfp.deadline)
  const { score, status } = useReadinessScore(rfp.id)
  const urgency = days <= 7 ? 'red' : days <= 30 ? 'amber' : 'green'
  const urgencyBg = { red: 'bg-red-500', amber: 'bg-amber-500', green: 'bg-emerald-500' }[urgency]
  const scoreBar = { red: 'bg-red-500', amber: 'bg-amber-500', green: 'bg-emerald-500' }[status]
  const scoreText = { red: 'text-red-600', amber: 'text-amber-600', green: 'text-emerald-600' }[status]

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      {/* Top accent bar */}
      <div className={`h-1 w-full ${urgency === 'red' ? 'bg-gradient-to-r from-red-500 to-rose-500' : urgency === 'amber' ? 'bg-gradient-to-r from-amber-400 to-orange-400' : 'bg-gradient-to-r from-emerald-400 to-teal-400'}`} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0 mr-3">
            <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1.5 line-clamp-2">{rfp.title}</h3>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-semibold border border-indigo-100">{rfp.funder_name}</span>
              {rfp.loi_required && <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md font-medium border border-purple-100">LOI</span>}
            </div>
          </div>
          <div className={`${urgencyBg} text-white text-xs px-2.5 py-1 rounded-lg font-bold shrink-0 shadow-sm`}>
            {days < 0 ? 'Expired' : days === 0 ? 'Today!' : `${days}d`}
          </div>
        </div>

        {/* Readiness */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-gray-400 font-medium">Readiness</span>
            <span className={`text-sm font-black ${scoreText}`}>{score}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div className={`h-1.5 rounded-full transition-all duration-500 ${scoreBar}`} style={{ width: `${score}%` }} />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
          <span className="font-medium">{rfp.budget_ceiling ? `$${rfp.budget_ceiling.toLocaleString()}` : 'No ceiling'}</span>
          <span>{new Date(rfp.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
        </div>

        <div className="flex gap-2">
          <Link href={`/app/rfp/${rfp.id}/draft`} className="flex-1 text-center text-xs bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
            Open
          </Link>
          <Link href={`/app/rfp/${rfp.id}/readiness`} className="flex-1 text-center text-xs bg-gray-50 text-gray-600 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium border border-gray-100">
            Score
          </Link>
          <Link href={`/app/rfp/${rfp.id}/budget`} className="flex-1 text-center text-xs bg-gray-50 text-gray-600 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium border border-gray-100">
            Budget
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { state } = useStore()
  const active = state.rfps.filter(r => r.status !== 'submitted')
  const urgent = active.filter(r => daysUntil(r.deadline) <= 7 && daysUntil(r.deadline) >= 0)
  const firstName = state.currentUser.name.split(' ')[0]

  const stats = [
    { label: 'Active RFPs', value: active.length, icon: FileText, from: 'from-blue-500', to: 'to-indigo-600', bg: 'bg-blue-50', text: 'text-blue-600' },
    { label: 'Urgent', value: urgent.length, icon: AlertCircle, from: 'from-red-500', to: 'to-rose-600', bg: 'bg-red-50', text: 'text-red-600' },
    { label: 'Team', value: state.teamMembers.length, icon: Clock, from: 'from-purple-500', to: 'to-violet-600', bg: 'bg-purple-50', text: 'text-purple-600' },
    { label: 'AI Decisions', value: state.auditLog.length, icon: CheckCircle, from: 'from-emerald-500', to: 'to-teal-600', bg: 'bg-emerald-50', text: 'text-emerald-600' },
  ]

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">Grant Workspace</p>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Good morning, {firstName} 👋</h1>
            <p className="text-gray-500 text-sm mt-1 capitalize">{state.currentUser.role} · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </div>
          <Link href="/app/rfp/new" className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all font-semibold text-sm shadow-md shadow-indigo-200">
            <Plus className="w-4 h-4" /> New RFP
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.bg}`}>
                  <s.icon className={`w-4.5 h-4.5 ${s.text}`} style={{ width: 18, height: 18 }} />
                </div>
                <TrendingUp className="w-3.5 h-3.5 text-gray-300" />
              </div>
              <div className="text-3xl font-black text-gray-900 mb-0.5">{s.value}</div>
              <div className="text-xs text-gray-400 font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* AI quick actions banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-indigo-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">AI agents ready</p>
              <p className="text-indigo-200 text-xs">Extract, draft, score, and validate with 4 specialized AI agents</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link href="/app/rfp/new" className="bg-white text-indigo-600 text-xs font-bold px-4 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
              New RFP <ArrowRight className="inline w-3 h-3 ml-1" />
            </Link>
            <Link href="/features" className="bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
              All Features
            </Link>
          </div>
        </div>

        {/* RFP Grid */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Active Proposals</h2>
          <span className="text-xs text-gray-400">{active.length} proposal{active.length !== 1 ? 's' : ''}</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {active.map(rfp => <RFPCard key={rfp.id} rfp={rfp} />)}
          <Link href="/app/rfp/new" className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 hover:border-indigo-400 hover:bg-indigo-50/40 transition-all group min-h-[200px]">
            <div className="w-14 h-14 bg-gray-100 group-hover:bg-indigo-100 rounded-2xl flex items-center justify-center mb-3 transition-colors">
              <Plus className="w-6 h-6 text-gray-400 group-hover:text-indigo-500 transition-colors" />
            </div>
            <span className="text-sm font-semibold text-gray-400 group-hover:text-indigo-600 transition-colors">Add New RFP</span>
            <span className="text-xs text-gray-300 group-hover:text-indigo-400 mt-1 transition-colors">Paste any RFP to get started</span>
          </Link>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Team Members</h2>
            <span className="text-xs text-gray-400">{state.teamMembers.length} members</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {state.teamMembers.map((m, i) => {
              const colors = ['bg-indigo-100 text-indigo-700', 'bg-purple-100 text-purple-700', 'bg-rose-100 text-rose-700', 'bg-amber-100 text-amber-700', 'bg-teal-100 text-teal-700']
              return (
                <div key={m.id} className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-black mb-2 ${colors[i % 5]}`}>
                    {m.name[0]}
                  </div>
                  <div className="text-xs font-semibold text-gray-900 truncate w-full">{m.name.split(' ')[0]}</div>
                  <div className="text-xs text-gray-400 capitalize truncate w-full">{m.role}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
