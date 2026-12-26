'use client'
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { AppState, RFP, Requirement, Section, BudgetItem, AuditEntry } from './types'
import { getSeedData } from './seed-data'

type Action =
  | { type: 'LOAD'; payload: AppState }
  | { type: 'ADD_RFP'; payload: RFP }
  | { type: 'SET_REQUIREMENTS'; payload: { rfp_id: string; requirements: Requirement[] } }
  | { type: 'UPDATE_REQUIREMENT'; payload: Partial<Requirement> & { id: string } }
  | { type: 'ADD_SECTION'; payload: Section }
  | { type: 'UPDATE_SECTION'; payload: Partial<Section> & { id: string } }
  | { type: 'ADD_BUDGET_ITEM'; payload: BudgetItem }
  | { type: 'REMOVE_BUDGET_ITEM'; payload: string }
  | { type: 'ADD_AUDIT'; payload: AuditEntry }
  | { type: 'SET_USER'; payload: { name: string; role: 'writer' | 'manager' | 'admin' } }

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD': return action.payload
    case 'ADD_RFP': return { ...state, rfps: [...state.rfps, action.payload] }
    case 'SET_REQUIREMENTS': return {
      ...state,
      requirements: [
        ...state.requirements.filter(r => r.rfp_id !== action.payload.rfp_id),
        ...action.payload.requirements,
      ]
    }
    case 'UPDATE_REQUIREMENT': return {
      ...state,
      requirements: state.requirements.map(r => r.id === action.payload.id ? { ...r, ...action.payload } : r)
    }
    case 'ADD_SECTION': return { ...state, sections: [...state.sections, action.payload] }
    case 'UPDATE_SECTION': return {
      ...state,
      sections: state.sections.map(s => s.id === action.payload.id ? { ...s, ...action.payload } : s)
    }
    case 'ADD_BUDGET_ITEM': return { ...state, budgetItems: [...state.budgetItems, action.payload] }
    case 'REMOVE_BUDGET_ITEM': return { ...state, budgetItems: state.budgetItems.filter(b => b.id !== action.payload) }
    case 'ADD_AUDIT': return { ...state, auditLog: [action.payload, ...state.auditLog] }
    case 'SET_USER': return { ...state, currentUser: action.payload }
    default: return state
  }
}

const StoreContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, getSeedData())

  useEffect(() => {
    try {
      const saved = localStorage.getItem('grantpilot_state')
      if (saved) dispatch({ type: 'LOAD', payload: JSON.parse(saved) })
    } catch {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem('grantpilot_state', JSON.stringify(state)) } catch {}
  }, [state])

  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function useRFP(id: string) {
  const { state } = useStore()
  return state.rfps.find(r => r.id === id)
}

export function useRequirements(rfp_id: string) {
  const { state } = useStore()
  return state.requirements.filter(r => r.rfp_id === rfp_id)
}

export function useSections(rfp_id: string) {
  const { state } = useStore()
  return state.sections.filter(s => s.rfp_id === rfp_id)
}

export function useBudgetItems(rfp_id: string) {
  const { state } = useStore()
  return state.budgetItems.filter(b => b.rfp_id === rfp_id)
}

export function useReadinessScore(rfp_id: string) {
  const { state } = useStore()
  const reqs = state.requirements.filter(r => r.rfp_id === rfp_id && r.mandatory)
  if (reqs.length === 0) return { score: 0, addressed: 0, total: 0, status: 'red' as const }
  const addressed = reqs.filter(r => r.status === 'complete').length
  const score = Math.round((addressed / reqs.length) * 100)
  const status = score >= 85 ? 'green' as const : score >= 60 ? 'amber' as const : 'red' as const
  return { score, addressed, total: reqs.length, status }
}

export function useIndirectRate(funder_type: string) {
  const rates: Record<string, number> = { USAID: 26, UN: 7, FCDO: 15, WorldBank: 13, Gates: 0, Other: 15 }
  return rates[funder_type] ?? 15
}

export function daysUntil(deadline: string) {
  return Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000)
}
