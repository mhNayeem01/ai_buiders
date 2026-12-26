'use client'
import { useStore, daysUntil } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { Users, FileText, Settings, Trash2, Shield } from 'lucide-react'

export default function AdminPage() {
  const { state, dispatch } = useStore()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600 text-sm">Logged in as: {state.currentUser.name} ({state.currentUser.role})</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total RFPs', value: state.rfps.length, icon: FileText, color: 'bg-blue-50 text-blue-600' },
            { label: 'Team Members', value: state.teamMembers.length, icon: Users, color: 'bg-purple-50 text-purple-600' },
            { label: 'Audit Entries', value: state.auditLog.length, icon: Shield, color: 'bg-green-50 text-green-600' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-5 flex items-center gap-4 shadow-sm">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}><s.icon className="w-6 h-6" /></div>
              <div><div className="text-3xl font-bold text-gray-900">{s.value}</div><div className="text-sm text-gray-500">{s.label}</div></div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* RFP Management */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2"><FileText className="w-4 h-4" /> RFP Management</h2>
              <Link href="/app/rfp/new" className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors">+ New RFP</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {state.rfps.map(rfp => {
                const days = daysUntil(rfp.deadline)
                return (
                  <div key={rfp.id} className="px-5 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{rfp.title}</p>
                      <p className="text-xs text-gray-500">{rfp.funder_name} · {days < 0 ? 'Expired' : `${days}d left`} · {rfp.status}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-3">
                      <Link href={`/app/rfp/${rfp.id}/draft`} className="text-xs text-indigo-600 hover:underline">Open</Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* User Management */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2"><Users className="w-4 h-4" /> User Management</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {state.teamMembers.map(m => (
                <div key={m.id} className="px-5 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">{m.name[0]}</div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{m.name}</p>
                      <p className="text-xs text-gray-500">{m.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">Active</span>
                    <select defaultValue="manager" className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500">
                      <option value="writer">Writer</option>
                      <option value="manager">Manager</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4" /> System Settings</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { label: 'AI Rate Limit', value: '10 calls/session', desc: 'Max Claude API calls per user session' },
              { label: 'Data Location', value: 'Client localStorage', desc: 'Production: AWS ap-south-1 (Bangladesh)' },
              { label: 'Default Indirect Rate', value: '15%', desc: 'Applied when funder type is "Other"' },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs text-gray-500 mb-1">{s.label}</div>
                <div className="text-sm font-semibold text-gray-900">{s.value}</div>
                <div className="text-xs text-gray-400 mt-1">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
