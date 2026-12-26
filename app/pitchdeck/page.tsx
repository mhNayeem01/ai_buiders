import Navbar from '@/components/Navbar'
import { TrendingUp } from 'lucide-react'

export default function PitchDeckPage() {
  const revenueTable = [
    { year: 'Year 1', orgs: 100, mrr: 39900, arr: 478800, growth: '—' },
    { year: 'Year 2', orgs: 600, mrr: 239400, arr: 2872800, growth: '6×' },
    { year: 'Year 3', orgs: 2500, mrr: 997500, arr: 11970000, growth: '4×' },
    { year: 'Year 4', orgs: 10000, mrr: 3990000, arr: 47880000, growth: '4×' },
    { year: 'Year 5', orgs: 22000, mrr: 8778000, arr: 105336000, growth: '2.2×' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-sm font-medium mb-3">
            All financial figures on this page are <strong className="ml-1">Projections</strong>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3"><TrendingUp className="w-8 h-8 text-indigo-600" /> Pitch Deck & Business Model</h1>
          <p className="text-gray-600">Path to US$100M ARR within 5 years.</p>
        </div>

        {/* Business Model */}
        <div className="grid md:grid-cols-3 gap-5 mb-6">
          {[
            { label: 'Who Pays', value: 'NGOs, Agencies, Universities', detail: 'Grant-writing teams at development organizations, government agencies, and social enterprises globally' },
            { label: 'Price (SaaS)', value: '$399/org/month', detail: 'Annual: $3,990 (2 months free). Enterprise (>50 users): $999/month. Local (Bangladesh): BDT 45,000/month.' },
            { label: 'Cost to Serve', value: '$35/org/month', detail: 'Claude API ~$20 + Infrastructure ~$10 + Support ~$5. Gross margin: 91.2% (Projection)' },
          ].map(b => (
            <div key={b.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-2">{b.label}</div>
              <div className="text-xl font-bold text-gray-900 mb-2">{b.value}</div>
              <p className="text-xs text-gray-600 leading-relaxed">{b.detail}</p>
            </div>
          ))}
        </div>

        {/* Revenue Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">5-Year Revenue Projection</h2>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">All figures are Projections</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <tr>
                  <th className="px-5 py-3 text-left">Year</th>
                  <th className="px-5 py-3 text-right">Orgs</th>
                  <th className="px-5 py-3 text-right">MRR (USD)</th>
                  <th className="px-5 py-3 text-right">ARR (USD)</th>
                  <th className="px-5 py-3 text-right">YoY Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {revenueTable.map((r, i) => (
                  <tr key={r.year} className={i === 4 ? 'bg-indigo-50 font-bold' : 'hover:bg-gray-50/50'}>
                    <td className="px-5 py-3.5 font-semibold text-gray-900">{r.year}</td>
                    <td className="px-5 py-3.5 text-right text-gray-700">{r.orgs.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-right font-mono text-gray-700">${r.mrr.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-gray-900">${r.arr.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-right">
                      {r.growth !== '—' ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">{r.growth}</span> : <span className="text-gray-400">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-500">Year 5 ARR = $105.3M (Projection). Gross margin 91.2%. Unit economics: $399/month price, $35/month cost to serve.</p>
          </div>
        </div>

        {/* Growth Path */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Path to $105M (Projection)</h2>
          <div className="space-y-3">
            {[
              { phase: 'Y1→Y2 (6×)', how: 'Direct outreach to 50 Dhaka NGO grant managers. Partner with 3 grant-writing consultancies (20% revenue share). 3-month free trials.' },
              { phase: 'Y2→Y3 (4×)', how: 'University network partnerships (BRAC University, North South). Expand to Kenya and India. Product Hunt launch. G2 listing.' },
              { phase: 'Y3→Y4 (4×)', how: 'Government agency deals. UK expansion (FCDO ecosystem). Enterprise tier ($999/month) for large INGOs.' },
              { phase: 'Y4→Y5 (2.2×)', how: 'Channel marketplace (grant consultancies resell GrantPilot). AI features upgrade. API licensing to INGOs with internal tech teams.' },
            ].map(p => (
              <div key={p.phase} className="flex gap-4">
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full h-fit shrink-0 whitespace-nowrap">{p.phase}</span>
                <p className="text-sm text-gray-600">{p.how}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Channel Plan */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Launch & Channel Plan</h2>
          <div className="space-y-3">
            {[
              { timeline: 'Week 1–2', action: 'Direct outreach to 50 Dhaka NGO grant managers via LinkedIn and NGO Affairs Bureau directory.' },
              { timeline: 'Week 3–4', action: 'Partner with 3 grant-writing consultancies. Offer GrantPilot as their backend tool (20% revenue share).' },
              { timeline: 'Month 2', action: 'Content marketing: "5 reasons NGOs lose competitive grants" blog. SEO target: "RFP compliance checklist Bangladesh".' },
              { timeline: 'Month 3', action: 'Webinar with BRAC Institute of Governance and Development. Live demo to 100+ NGO attendees.' },
              { timeline: 'Month 4+', action: 'Product Hunt launch. G2 Crowd listing. University partnerships: BRAC University + North South University.' },
            ].map(c => (
              <div key={c.timeline} className="flex gap-4">
                <span className="text-xs font-semibold text-gray-500 w-20 shrink-0">{c.timeline}</span>
                <p className="text-sm text-gray-700">{c.action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* First 100 customers */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white">
          <h2 className="font-bold text-lg mb-3">First 100 Customers Plan (Projection)</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { n: '50', source: 'Direct Outreach', detail: 'Personal outreach to known NGO contacts in Dhaka. 3-month free trial offer.' },
              { n: '30', source: 'Consultancies', detail: 'Revenue-share deal with 3 established grant-writing firms in Bangladesh.' },
              { n: '20', source: 'Universities', detail: 'Partnerships with 2 Dhaka universities with active research grant programmes.' },
            ].map(c => (
              <div key={c.source} className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-black mb-1">{c.n}</div>
                <div className="font-semibold text-sm mb-1">{c.source}</div>
                <div className="text-indigo-200 text-xs">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
