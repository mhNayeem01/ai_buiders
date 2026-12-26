export type FunderType = 'USAID' | 'UN' | 'FCDO' | 'WorldBank' | 'Gates' | 'Other'
export type RFPStatus = 'draft' | 'active' | 'submitted' | 'expired'
export type ReqStatus = 'unaddressed' | 'in_progress' | 'complete'
export type SectionStatus = 'unassigned' | 'in_progress' | 'complete'
export type BudgetCategory = 'Personnel' | 'Travel' | 'Equipment' | 'Indirect' | 'Other'
export type UserRole = 'writer' | 'manager' | 'admin'

export interface RFP {
  id: string
  title: string
  funder_name: string
  funder_type: FunderType
  raw_text: string
  deadline: string
  budget_ceiling: number | null
  page_limit: number
  loi_required: boolean
  loi_deadline: string | null
  status: RFPStatus
  created_at: string
}

export interface Requirement {
  id: string
  rfp_id: string
  req_id: string
  text: string
  mandatory: boolean
  section: string
  word_limit: number | null
  status: ReqStatus
  assignee: string
}

export interface Section {
  id: string
  rfp_id: string
  section_name: string
  draft_text: string
  word_count: number
  word_limit: number
  assignee: string
  status: SectionStatus
}

export interface BudgetItem {
  id: string
  rfp_id: string
  category: BudgetCategory
  description: string
  amount: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
}

export interface AuditEntry {
  id: string
  event_type: string
  rfp_id: string
  req_ids: string[]
  agent_name: string
  input_summary: string
  output_summary: string
  score: number | null
  kb_rule: string
  timestamp: string
}

export interface Funder {
  id: string
  name: string
  funder_type: FunderType
  indirect_rate: number
  min_award: number
  max_award: number
  focus_areas: string[]
  past_awards: { title: string; amount: number; year: number; theme: string }[]
}

export interface AppState {
  rfps: RFP[]
  requirements: Requirement[]
  sections: Section[]
  budgetItems: BudgetItem[]
  teamMembers: TeamMember[]
  auditLog: AuditEntry[]
  funders: Funder[]
  currentUser: { name: string; role: UserRole }
}
