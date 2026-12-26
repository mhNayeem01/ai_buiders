import Link from 'next/link'
import { FileText, Zap, Target, Shield, TrendingUp, CheckCircle, ArrowRight, Globe, Users, Clock } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">GrantPilot</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/app" className="text-sm text-gray-600 hover:text-gray-900 font-medium">Dashboard</Link>
            <Link href="/demo-user" className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">Try Demo Free</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Zap className="w-4 h-4" /> Built for NGOs in Dhaka, scaling to the world
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Win more grants.<br />
          <span className="text-indigo-600">GrantPilot</span> turns 40-hour<br />proposals into 8-hour wins.
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          The AI copilot that reads your RFP, builds the compliance matrix, drafts each section, and scores your proposal before you submit. Built for NGOs in Dhaka, scaling to Kenya, India, and the UK. No login needed.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <Link href="/demo-user" className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 transition-all text-lg font-semibold shadow-lg hover:shadow-xl">
            Try Demo Free <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/demo-admin" className="flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all text-lg font-semibold border-2 border-gray-200">
            Admin Demo <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        <p className="text-sm text-gray-500">No login required · Sample data preloaded · Works on mobile</p>
      </section>

      {/* Stats */}
      <section className="bg-indigo-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { label: 'Hours saved per proposal', value: '32hrs' },
            { label: 'Avg proposal win rate increase', value: '3.2×' },
            { label: 'NGOs in target market (Dhaka)', value: '200+' },
            { label: 'Projected Year 5 ARR', value: '$105M' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold mb-1">{s.value}</div>
              <div className="text-indigo-200 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything your grant team needs</h2>
          <p className="text-gray-600 text-lg">From RFP ingestion to submission — all in one platform</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: FileText, title: 'RFP Ingestion & Extraction', desc: 'Paste any RFP and get a full compliance matrix in seconds. AI extracts every requirement automatically.', color: 'bg-blue-50 text-blue-600' },
            { icon: Zap, title: 'AI Section Drafter', desc: 'Click any section to generate a professional 300–500 word draft citing compliance requirements.', color: 'bg-purple-50 text-purple-600' },
            { icon: Target, title: 'Readiness Score', desc: 'Real-time gauge shows your proposal readiness (0–100%). Green at ≥85% — ready to submit.', color: 'bg-green-50 text-green-600' },
            { icon: Clock, title: 'Deadline Tracker', desc: 'All RFPs with countdown timers, LOI flags, and urgency badges so nothing slips through.', color: 'bg-orange-50 text-orange-600' },
            { icon: Users, title: 'Team Collaboration', desc: 'Assign sections to writers, track progress, and see who is working on what in real time.', color: 'bg-pink-50 text-pink-600' },
            { icon: TrendingUp, title: 'Budget Validator', desc: 'Auto-calculates indirect costs at the correct funder rate. Instant ceiling compliance check.', color: 'bg-indigo-50 text-indigo-600' },
          ].map(f => (
            <div key={f.title} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-4`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">From RFP to ready proposal in 8 hours</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Paste RFP', desc: 'Upload or paste your RFP text. AI extracts all requirements instantly.' },
              { step: '02', title: 'Review Matrix', desc: 'See every requirement mapped to sections. Assign writers to each.' },
              { step: '03', title: 'Draft with AI', desc: 'Click to generate professional drafts for each section in seconds.' },
              { step: '04', title: 'Submit Ready', desc: 'Reach 85% readiness score and assemble your submission package.' },
            ].map(s => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4">{s.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global expansion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium mb-4">
              <Globe className="w-4 h-4" /> Deploy locally, expand globally
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Starting in Dhaka. Going global.</h2>
            <p className="text-gray-600 mb-6">We launch with 200 NGOs in Dhaka at BDT 45,000/month, then expand across Bangladesh's 64 districts, then to Kenya, India, and the UK — with language, currency, and data residency adapted for each market.</p>
            <div className="space-y-3">
              {[
                { flag: '🇧🇩', market: 'Bangladesh (Dhaka)', detail: 'BDT 45,000/mo · Bengali UI · AWS Mumbai' },
                { flag: '🇰🇪', market: 'Kenya (Y2)', detail: 'USD pricing · AWS Cape Town' },
                { flag: '🇮🇳', market: 'India (Y2)', detail: '₹35,000/mo · Hindi UI · DPDP Act compliant' },
                { flag: '🇬🇧', market: 'UK (Y3)', detail: '£320/mo · GDPR · AWS London' },
              ].map(m => (
                <div key={m.market} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                  <span className="text-2xl">{m.flag}</span>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">{m.market}</div>
                    <div className="text-gray-500 text-xs">{m.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8">
            <h3 className="font-bold text-gray-900 mb-4">5-Year Revenue Projection</h3>
            <div className="space-y-3">
              {[
                { year: 'Year 1', orgs: '100 orgs', arr: '$478K' },
                { year: 'Year 2', orgs: '600 orgs', arr: '$2.9M' },
                { year: 'Year 3', orgs: '2,500 orgs', arr: '$12M' },
                { year: 'Year 4', orgs: '10,000 orgs', arr: '$47.9M' },
                { year: 'Year 5', orgs: '22,000 orgs', arr: '$105M' },
              ].map((r, i) => (
                <div key={r.year} className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-500 w-12">{r.year}</span>
                  <div className="flex-1 bg-white rounded-lg h-6 overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-lg transition-all" style={{ width: `${[5,15,30,60,100][i]}%` }} />
                  </div>
                  <span className="text-xs font-bold text-gray-700 w-16 text-right">{r.arr}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">All figures are projections.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to win more grants?</h2>
          <p className="text-indigo-200 mb-8 text-lg">We just launched GrantPilot — the AI copilot that reads your RFP, builds the compliance matrix, drafts each section, and scores your proposal before you submit. No login needed. Try it free.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/demo-user" className="flex items-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl hover:bg-indigo-50 transition-all text-lg font-semibold shadow-lg">
              Try Demo Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/features" className="flex items-center gap-2 text-white border-2 border-indigo-400 px-8 py-4 rounded-xl hover:border-white transition-all text-lg font-semibold">
              View All Features
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 GrantPilot. All projections are estimates.</span>
          <div className="flex gap-6">
            {['/features','/security','/data','/architecture','/pitchdeck','/audit'].map(h => (
              <Link key={h} href={h} className="hover:text-white transition-colors capitalize">{h.replace('/','')}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
