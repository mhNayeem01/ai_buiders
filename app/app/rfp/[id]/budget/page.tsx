'use client'
import { useParams } from 'next/navigation'
import { useRFP, useBudgetItems, useStore, useIndirectRate } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { useState } from 'react'
import { Plus, Trash2, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react'
import { BudgetItem, BudgetCategory, AuditEntry } from '@/lib/types'

const CATEGORIES: BudgetCategory[] = ['Personnel', 'Travel', 'Equipment', 'Indirect', 'Other']

export default function BudgetPage() {
  const { id } = useParams() as { id: string }
  const rfp = useRFP(id)
  const items = useBudgetItems(id)
  const { state, dispatch } = useStore()
  const indirectRate = useIndirectRate(rfp?.funder_type || 'Other')

  const [desc, setDesc] = useState('')
  const [category, setCategory] = useState<BudgetCategory>('Personnel')
  const [amount, setAmount] = useState('')
  const [validation, setValidation] = useState<{ subtotal: number; indirect_amount: number; total: number; ceiling: number; status: string; warning: string | null } | null>(null)
  const [loading, setLoading] = useState(false)

  if (!rfp) return <div className="p-8 text-center text-gray-500">RFP not found. <Link href="/app" className="text-indigo-600">Go back</Link></div>

  const directItems = items.filter(i => i.category !== 'Indirect')
  const subtotal = directItems.reduce((s, i) => s + i.amount, 0)
  const indirectAmt = Math.round(subtotal * indirectRate / 100)
  const total = subtotal + indirectAmt

  function addItem() {
    if (!desc || !amount || isNaN(Number(amount))) return
    const item: BudgetItem = { id: `bi_${Date.now()}`, rfp_id: id, category, description: desc, amount: Number(amount) }
    dispatch({ type: 'ADD_BUDGET_ITEM', payload: item })
    setDesc(''); setAmount('')
  }

  async function validate() {
    setLoading(true)
    try {
      const res = await fetch('/api/budget/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget_items: items, funder_type: rfp?.funder_type, budget_ceiling: rfp?.budget_ceiling }),
      })
      const data = await res.json()
      setValidation(data)
      const audit: AuditEntry = { id: `audit_${Date.now()}`, event_type: 'budget_validation', rfp_id: id, req_ids: [], agent_name: 'Agent D — Budget Validator', input_summary: `${rfp?.funder_type}, ceiling $${rfp?.budget_ceiling}, ${items.length} items`, output_summary: `Indirect (${data.indirect_rate}%): $${data.indirect_amount}. Total: $${data.total}. ${data.status}.`, score: null, kb_rule: data.kb_rule || 'KB-03, KB-04', timestamp: new Date().toISOString() }
      dispatch({ type: 'ADD_AUDIT', payload: audit })
    } catch (e) { alert(String(e)) }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Budget Builder & Validator (F6)</h1>
            <p className="text-gray-600 text-sm mt-1">{rfp.title} · Funder: {rfp.funder_name} · Indirect rate: {indirectRate}%</p>
          </div>
          <Link href={`/app/rfp/${id}/draft`} className="text-sm text-indigo-600 hover:underline">← Back to Draft</Link>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Direct Costs', value: `$${subtotal.toLocaleString()}`, color: 'text-gray-900' },
            { label: `Indirect (${indirectRate}%)`, value: `$${indirectAmt.toLocaleString()}`, color: 'text-indigo-600' },
            { label: 'Total Budget', value: `$${total.toLocaleString()}`, color: 'text-gray-900' },
            { label: 'Ceiling', value: rfp.budget_ceiling ? `$${rfp.budget_ceiling.toLocaleString()}` : 'Not stated', color: total > (rfp.budget_ceiling || 500000) ? 'text-red-600' : 'text-green-600' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
              <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add item */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
          <h2 className="font-semibold text-gray-900 mb-4">Add Line Item</h2>
          <div className="flex gap-3 flex-wrap">
            <select value={category} onChange={e => setCategory(e.target.value as BudgetCategory)}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" className="flex-1 min-w-48 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount (USD)" type="number" min="0" className="w-36 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <button onClick={addItem} className="flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors text-sm font-medium">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
        </div>

        {/* Items table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
              <tr>
                <th className="px-5 py-3 text-left">Category</th>
                <th className="px-5 py-3 text-left">Description</th>
                <th className="px-5 py-3 text-right">Amount (USD)</th>
                <th className="px-5 py-3 text-left w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="px-5 py-3"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{item.category}</span></td>
                  <td className="px-5 py-3 text-gray-700">{item.description}</td>
                  <td className="px-5 py-3 text-right font-mono font-medium text-gray-900">${item.amount.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <button onClick={() => dispatch({ type: 'REMOVE_BUDGET_ITEM', payload: item.id })} className="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td colSpan={2} className="px-5 py-3 text-gray-700">Direct Subtotal</td>
                <td className="px-5 py-3 text-right font-mono text-gray-900">${subtotal.toLocaleString()}</td>
                <td />
              </tr>
              <tr className="bg-indigo-50">
                <td colSpan={2} className="px-5 py-3 text-indigo-700">Indirect Costs ({indirectRate}% — {rfp.funder_name} rate)</td>
                <td className="px-5 py-3 text-right font-mono text-indigo-700 font-semibold">${indirectAmt.toLocaleString()}</td>
                <td />
              </tr>
              <tr className="bg-gray-100 font-bold">
                <td colSpan={2} className="px-5 py-3 text-gray-900">Total Budget</td>
                <td className="px-5 py-3 text-right font-mono text-gray-900">${total.toLocaleString()}</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>

        {/* Validate */}
        <button onClick={validate} disabled={loading || items.length === 0}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors font-semibold disabled:opacity-60 mb-4">
          {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Validating...</> : 'Validate Budget'}
        </button>

        {validation && (
          <div className={`rounded-2xl border p-5 ${validation.status === 'within_ceiling' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className={`flex items-center gap-2 font-semibold mb-2 ${validation.status === 'within_ceiling' ? 'text-green-700' : 'text-red-700'}`}>
              {validation.status === 'within_ceiling' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              {validation.status === 'within_ceiling' ? '✅ Within Ceiling' : '⚠️ Exceeds Ceiling'}
            </div>
            {validation.warning && <p className="text-sm text-gray-700 mb-1">{validation.warning}</p>}
            <p className="text-xs text-gray-500">Indirect rate: {validation.indirect_rate}% · Total: ${validation.total?.toLocaleString()} · Ceiling: ${validation.ceiling?.toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  )
}
