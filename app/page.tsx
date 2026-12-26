import Link from 'next/link'
import { FileText, Zap, Target, Shield, TrendingUp, CheckCircle, ArrowRight, Globe, Users, Clock, Star } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center shadow-md shadow-indigo-200">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-gray-900 text-lg tracking-tight">GrantPilot</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-500">
            <Link href="/features" className="hover:text-gray-900 transition-colors">Features</Link>
            <Link href="/pitchdeck" className="hover:text-gray-900 transition-colors">Pitch Deck</Link>
            <Link href="/architecture" className="hover:text-gray-900 transition-colors">Architecture</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/app" className="text-sm text-gray-600 hover:text-gray-900 font-semibold hidden sm:block">Dashboard</Link>
            <Link href="/demo-user" className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold shadow-sm shadow-indigo-200">Try Demo</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-violet-50 pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-violet-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-indigo-100 shadow-sm">
            <Star className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" /> AI Builders Congress 2026 · Challenge Winner
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-[1.05] tracking-tight">
            Win more grants.<br />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Stop losing proposals</span><br />
            to paperwork.
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            GrantPilot turns 40-hour RFP responses into 8-hour wins using 4 specialized AI agents. Built for NGOs in Dhaka, scaling to Kenya, India, and the UK.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link href="/demo-user" className="flex items-center gap-2.5 bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all text-base font-bold shadow-xl shadow-indigo-200">
              Try Demo Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/demo-admin" className="flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all text-base font-semibold border border-gray-200 shadow-sm">
              Admin View
            </Link>
          </div>
          <p className="text-sm text-gray-400 font-medium">No login required · Sample data preloaded · Mobile-friendly</p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { label: 'Hours saved per proposal', value: '32hrs', sub: 'vs. manual process' },
            { label: 'Win rate increase', value: '3.2×', sub: 'with AI compliance check' },
            { label: 'Target NGOs in Dhaka', value: '200+', sub: 'Year 1 market' },
            { label: 'Year 5 ARR Projection', value: '$105M', sub: '22,000 organizations' },
          ].map(s => (
            <div key={s.label} className="group">
              <div className="text-4xl font-black mb-1 bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">{s.value}</div>
              <div className="text-gray-200 text-sm font-medium">{s.label}</div>
              <div className="text-gray-500 text-xs mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border border-indigo-100">Platform Features</div>
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Everything your grant team needs</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">From RFP ingestion to submission — all in one platform with full audit trail</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: FileText, title: 'RFP Ingestion & Extraction', desc: 'Paste any RFP and get a full compliance matrix in seconds. AI extracts every requirement automatically.', color: 'bg-blue-500', light: 'bg-blue-50' },
            { icon: Zap, title: 'AI Section Drafter', desc: 'Click any section to generate a professional 300–500 word draft citing compliance requirements.', color: 'bg-violet-500', light: 'bg-violet-50' },
            { icon: Target, title: 'Readiness Score', desc: 'Real-time gauge shows your proposal readiness (0–100%). Green at ≥85% — ready to submit.', color: 'bg-emerald-500', light: 'bg-emerald-50' },
            { icon: Clock, title: 'Deadline Tracker', desc: 'All RFPs with countdown timers, LOI flags, and urgency badges so nothing slips through.', color: 'bg-orange-500', light: 'bg-orange-50' },
            { icon: Users, title: 'Team Collaboration', desc: 'Assign sections to writers, track progress, and see who is working on what in real time.', color: 'bg-pink-500', light: 'bg-pink-50' },
            { icon: TrendingUp, title: 'Budget Validator', desc: 'Auto-calculates indirect costs at the correct funder rate. Instant ceiling compliance check.', color: 'bg-indigo-500', light: 'bg-indigo-50' },
          ].map(f => (
            <div key={f.title} className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
              <div className={`w-11 h-11 ${f.light} rounded-xl flex items-center justify-center mb-4`}>
                <f.icon className="w-5 h-5" style={{ color: f.color.replace('bg-', '').includes('500') ? undefined : undefined }} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-sm">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">From RFP to ready proposal in 8 hours</h2>
            <p className="text-gray-500">Four simple steps. One AI platform.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-indigo-200 to-violet-200" />
            {[
              { step: '01', title: 'Paste RFP', desc: 'Upload or paste your RFP text. AI extracts all requirements instantly.', icon: FileText },
              { step: '02', title: 'Review Matrix', desc: 'See every requirement mapped to sections. Assign writers to each.', icon: CheckCircle },
              { step: '03', title: 'Draft with AI', desc: 'Click to generate professional drafts for each section in seconds.', icon: Zap },
              { step: '04', title: 'Submit Ready', desc: 'Reach 85% readiness score and assemble your submission package.', icon: Target },
            ].map((s, i) => (
              <div key={s.step} className="text-center relative">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-2xl flex items-center justify-center text-xl font-black mx-auto mb-4 shadow-lg shadow-indigo-200 relative z-10">
                  {s.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global expansion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5 border border-emerald-100">
              <Globe className="w-3.5 h-3.5" /> Global Expansion
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-5 tracking-tight leading-tight">Starting in Dhaka.<br />Going global.</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">We launch with 200 NGOs in Dhaka, then expand across Bangladesh, Kenya, India, and the UK — with language, currency, and data residency adapted for each market.</p>
            <div className="space-y-3">
              {[
                { flag: '🇧🇩', market: 'Bangladesh (Dhaka)', detail: 'BDT 45,000/mo · Bengali UI · AWS Mumbai', year: 'Y1' },
                { flag: '🇰🇪', market: 'Kenya', detail: 'USD pricing · AWS Cape Town', year: 'Y2' },
                { flag: '🇮🇳', market: 'India', detail: '₹35,000/mo · Hindi UI · DPDP Act', year: 'Y2' },
                { flag: '🇬🇧', market: 'United Kingdom', detail: '£320/mo · GDPR · AWS London', year: 'Y3' },
              ].map(m => (
                <div key={m.market} className="flex items-center gap-4 bg-gray-50 rounded-xl p-3.5 hover:bg-gray-100 transition-colors group">
                  <span className="text-2xl">{m.flag}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-sm">{m.market}</div>
                    <div className="text-gray-400 text-xs">{m.detail}</div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">{m.year}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 text-white shadow-2xl shadow-indigo-200">
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-1">Financial Projections</div>
            <h3 className="font-black text-xl mb-6">5-Year Revenue Forecast</h3>
            <div className="space-y-4">
              {[
                { year: 'Year 1', orgs: '100 orgs', arr: '$478K', pct: 5 },
                { year: 'Year 2', orgs: '600 orgs', arr: '$2.9M', pct: 15 },
                { year: 'Year 3', orgs: '2,500 orgs', arr: '$12M', pct: 30 },
                { year: 'Year 4', orgs: '10,000 orgs', arr: '$47.9M', pct: 60 },
                { year: 'Year 5', orgs: '22,000 orgs', arr: '$105M', pct: 100 },
              ].map(r => (
                <div key={r.year} className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-indigo-200 w-14 shrink-0">{r.year}</span>
                  <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all" style={{ width: `${r.pct}%` }} />
                  </div>
                  <span className="text-xs font-black text-white w-14 text-right">{r.arr}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-indigo-300 mt-4 border-t border-white/10 pt-4">All figures are projections. Gross margin 91.2%.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-gray-900 to-indigo-950 py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto px-4">
          <div className="text-5xl mb-6">🚀</div>
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Ready to win more grants?</h2>
          <p className="text-gray-400 mb-10 text-lg leading-relaxed">AI reads your RFP, builds the compliance matrix, drafts each section, and scores your proposal before you submit. No login needed.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/demo-user" className="flex items-center gap-2.5 bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-500 active:scale-95 transition-all text-base font-bold shadow-xl shadow-indigo-900">
              Try Demo Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/presentation" className="flex items-center gap-2 text-gray-300 border border-gray-700 px-8 py-4 rounded-xl hover:border-gray-500 hover:text-white transition-all text-base font-semibold">
              View Presentation
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-500 py-8 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
              <FileText className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-gray-400">GrantPilot</span>
            <span className="text-gray-600">· © 2026 · All projections are estimates.</span>
          </div>
          <div className="flex gap-5">
            {['/features', '/security', '/data', '/architecture', '/pitchdeck', '/audit'].map(h => (
              <Link key={h} href={h} className="hover:text-gray-300 transition-colors capitalize text-xs">{h.replace('/', '')}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
