import { NextRequest, NextResponse } from 'next/server'

const RATES: Record<string, number> = { USAID: 26, UN: 7, FCDO: 15, WorldBank: 13, Gates: 0, Other: 15 }

export async function POST(req: NextRequest) {
  try {
    const { budget_items, funder_type, budget_ceiling } = await req.json()
    const indirect_rate = RATES[funder_type] ?? 15
    const direct = (budget_items as { amount: number; category: string }[])
      .filter(i => i.category !== 'Indirect')
      .reduce((s, i) => s + (i.amount || 0), 0)
    const indirect_amount = Math.round(direct * indirect_rate / 100)
    const total = direct + indirect_amount
    const ceiling = budget_ceiling || 500000
    const status = total <= ceiling ? 'within_ceiling' : 'exceeds_ceiling'
    const warning = !budget_ceiling ? 'No budget ceiling stated in RFP — using assumed ceiling of $500,000 (KB-04).' :
      total > ceiling * 1.05 ? `Total exceeds ceiling by ${Math.round(((total - ceiling) / ceiling) * 100)}%. Reduce costs before submitting (KB-04).` : null
    return NextResponse.json({ subtotal: direct, indirect_rate, indirect_amount, total, ceiling, status, warning, kb_rule: 'KB-03, KB-04' })
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
