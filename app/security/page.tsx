import Navbar from '@/components/Navbar'
import { Shield, Lock, Eye, Database } from 'lucide-react'

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3"><Shield className="w-8 h-8 text-indigo-600" /> Security & Privacy</h1>
          <p className="text-gray-600">Controls, roles, input validation, and privacy measures.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Roles */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Lock className="w-4 h-4 text-indigo-600" /> Roles & Permissions</h2>
            <div className="space-y-4">
              {[
                { role: 'Writer', color: 'bg-blue-50 text-blue-700', perms: ['Read own assigned sections', 'Write draft text', 'Read requirements'], denied: ['Access /admin', 'View other users data', 'Delete records'] },
                { role: 'Manager', color: 'bg-purple-50 text-purple-700', perms: ['All Writer permissions', 'Create new RFPs', 'Assign sections to team', 'Export submission packages'], denied: ['Manage users', 'View full audit log', 'System settings'] },
                { role: 'Admin', color: 'bg-red-50 text-red-700', perms: ['All Manager permissions', 'Manage users and roles', 'View full audit log', 'Delete RFPs', 'Change system settings'], denied: [] },
              ].map(r => (
                <div key={r.role} className="border border-gray-100 rounded-xl p-4">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${r.color} mb-2 inline-block`}>{r.role}</span>
                  <ul className="text-xs text-gray-600 space-y-0.5">
                    {r.perms.map(p => <li key={p} className="flex items-center gap-1.5"><span className="text-green-500">✓</span>{p}</li>)}
                    {r.denied.map(p => <li key={p} className="flex items-center gap-1.5"><span className="text-red-400">✗</span>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Input Validation */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Eye className="w-4 h-4 text-indigo-600" /> Input Validation Rules</h2>
            <div className="space-y-3">
              {[
                { field: 'RFP Text', rule: 'Max 50,000 chars · Strip HTML · Min 100 chars · No XSS' },
                { field: 'Budget Amounts', rule: 'Positive numbers only · Max 10,000,000 · Reject non-numeric' },
                { field: 'Deadlines', rule: 'Valid future date (unless practice mode) · ISO8601 format' },
                { field: 'All Text Fields', rule: 'Sanitised before storage and display · DOMPurify equivalent' },
                { field: 'API Key', rule: 'Server-side only · .env.local · Never logged or sent to client' },
                { field: 'RFP Requirements', rule: 'Max 20 per extraction · Schema validated before DB write' },
              ].map(v => (
                <div key={v.field} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className="text-xs font-semibold text-gray-700 w-28 shrink-0">{v.field}</span>
                  <span className="text-xs text-gray-600">{v.rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Data */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Database className="w-4 h-4 text-indigo-600" /> Privacy & Data Controls</h2>
            <div className="space-y-3 text-sm text-gray-600">
              {[
                ['Data Location', 'Client localStorage (demo). Production: AWS ap-south-1 (Bangladesh).'],
                ['Data Retention', 'Demo data: session only. User data: until deleted by admin.'],
                ['Personal Data', 'No real personal data collected. All demo data is synthetic.'],
                ['Cookies', 'Session cookie only. No tracking or analytics cookies.'],
                ['Deletion', 'Admin can delete any RFP and all associated records from /admin. Permanent.'],
                ['Compliance', 'Bangladesh Data Protection Act 2023. GDPR (UK/EU expansion). DPDP Act (India).'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <span className="font-medium text-gray-700 w-28 shrink-0 text-xs">{k}</span>
                  <span className="text-xs">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Responsible AI */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Responsible AI Controls</h2>
            <div className="space-y-3">
              {[
                { label: 'Human Approval', desc: 'Every AI draft requires human Accept/Revise before marking complete.' },
                { label: 'Bias Check', desc: 'Agent B instructed to use neutral language, avoid assumptions about gender/ethnicity/religion.' },
                { label: 'Transparency Banner', desc: 'Every AI output shown with yellow "AI-generated — review before submitting" banner.' },
                { label: 'Audit Trail', desc: 'Every AI decision logged with agent name, inputs, outputs, KB rule cited. Append-only.' },
                { label: 'Rate Limiting', desc: 'Max 10 AI calls per session to prevent misuse and cost overrun.' },
                { label: 'Known Limits', desc: 'AI may hallucinate requirements. Always verify against original RFP PDF. Does not replace legal review.' },
              ].map(item => (
                <div key={item.label} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className="text-xs font-semibold text-indigo-700 w-32 shrink-0">{item.label}</span>
                  <span className="text-xs text-gray-600">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
