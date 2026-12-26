import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FileText, Zap, Target, TrendingUp, Globe, Users, ArrowRight } from 'lucide-react'

export default function PresentationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">GrantPilot — Presentation</h1>
          <p className="text-gray-600">AI Grant & RFP Response Automation Platform</p>
        </div>

        <div className="space-y-6">
          {/* Slide 1: Problem */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-3xl p-8">
            <div className="text-xs font-bold text-red-500 uppercase tracking-widest mb-3">Slide 1 — The Problem</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">NGOs are losing millions in grants they should be winning</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { stat: '40 hrs', label: 'Per proposal', desc: 'Manual RFP reading, compliance checklist, section drafting over email' },
                { stat: '12–18%', label: 'Win rate', desc: 'Proposals fail eligibility checks discovered only at submission' },
                { stat: '$80–200K', label: 'Lost annually', desc: 'Per NGO from missed or non-compliant submissions in Dhaka alone' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm text-center">
                  <div className="text-3xl font-black text-red-600 mb-1">{s.stat}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{s.label}</div>
                  <div className="text-xs text-gray-600">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide 2: Solution */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 rounded-3xl p-8">
            <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3">Slide 2 — The Solution</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">GrantPilot: From 40 hours to 8 hours</h2>
            <p className="text-gray-600 mb-5">AI reads your RFP → builds compliance matrix → drafts every section → scores readiness → assembles submission package</p>
            <div className="flex items-center gap-3 flex-wrap">
              {['Paste RFP', 'AI Extracts Requirements', 'Draft with AI', 'Score ≥85%', 'Submit Package'].map((s, i) => (
                <div key={s} className="flex items-center gap-3">
                  <div className="bg-indigo-600 text-white rounded-xl px-4 py-2 text-sm font-semibold">{i+1}. {s}</div>
                  {i < 4 && <ArrowRight className="w-4 h-4 text-indigo-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* Slide 3: AI Depth */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
            <div className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-3">Slide 3 — AI Architecture</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4 specialized AI agents, 7 KB rules, full audit trail</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: FileText, name: 'Agent A', job: 'RFP Extractor', color: 'bg-blue-50 text-blue-600' },
                { icon: Zap, name: 'Agent B', job: 'Section Drafter', color: 'bg-purple-50 text-purple-600' },
                { icon: Target, name: 'Agent C', job: 'Readiness Scorer', color: 'bg-green-50 text-green-600' },
                { icon: TrendingUp, name: 'Agent D', job: 'Budget Validator', color: 'bg-orange-50 text-orange-600' },
              ].map(a => (
                <div key={a.name} className="text-center">
                  <div className={`w-14 h-14 ${a.color} rounded-2xl flex items-center justify-center mx-auto mb-3`}><a.icon className="w-7 h-7" /></div>
                  <div className="font-bold text-gray-900 text-sm">{a.name}</div>
                  <div className="text-xs text-gray-600">{a.job}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide 4: Impact */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-3xl p-8">
            <div className="text-xs font-bold text-green-500 uppercase tracking-widest mb-3">Slide 4 — Impact</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Measurable impact from day one</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { stat: '80%', label: 'Time reduction', desc: '40 hours → 8 hours per proposal' },
                { stat: '3.2×', label: 'Win rate increase', desc: 'Compliance gaps caught before submission' },
                { stat: '$105M', label: 'Year 5 ARR', desc: '22,000 organizations across 4 countries' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm text-center">
                  <div className="text-3xl font-black text-green-600 mb-1">{s.stat}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{s.label}</div>
                  <div className="text-xs text-gray-600">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide 5: Global */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-3xl p-8">
            <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-3">Slide 5 — Global Expansion</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🇧🇩 Dhaka → 🇧🇩 Bangladesh → 🇰🇪 Kenya → 🇮🇳 India → 🇬🇧 UK</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { market: 'Year 1 — Dhaka, Bangladesh', detail: '200 NGOs · BDT 45,000/month · Bengali UI · AWS Mumbai' },
                { market: 'Year 2 — National + Kenya', detail: '64 districts · FCDO/USAID ecosystem · USD pricing' },
                { market: 'Year 2 — India', detail: 'FCSR grants · ₹35,000/month · Hindi UI · DPDP Act compliant' },
                { market: 'Year 3 — United Kingdom', detail: 'FCDO · National Lottery · £320/month · GDPR · AWS London' },
              ].map(m => (
                <div key={m.market} className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-semibold text-gray-900 text-sm mb-1">{m.market}</div>
                  <div className="text-xs text-gray-600">{m.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link href="/demo-user" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 transition-colors font-semibold text-lg">
              Try the Live Demo <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
