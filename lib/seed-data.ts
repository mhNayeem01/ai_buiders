import { AppState } from './types'

function daysFromNow(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

export function getSeedData(): AppState {
  return {
    currentUser: { name: 'Rahela', role: 'manager' },
    teamMembers: [
      { id: 'tm1', name: 'Rahela', role: 'Senior Writer' },
      { id: 'tm2', name: 'Tanvir', role: 'Budget Officer' },
      { id: 'tm3', name: 'Nusrat', role: 'M&E Specialist' },
      { id: 'tm4', name: 'Karim', role: 'Technical Lead' },
      { id: 'tm5', name: 'Dina', role: 'Director' },
    ],
    funders: [
      {
        id: 'f1', name: 'USAID', funder_type: 'USAID', indirect_rate: 26,
        min_award: 100000, max_award: 2000000,
        focus_areas: ['Climate', 'Health', 'Education', 'Democracy'],
        past_awards: [
          { title: 'Bangladesh Climate Adaptation', amount: 450000, year: 2024, theme: 'Climate Resilience' },
          { title: 'Youth Education Initiative', amount: 320000, year: 2023, theme: 'Education' },
          { title: 'Health Systems Strengthening', amount: 780000, year: 2023, theme: 'Health' },
        ]
      },
      {
        id: 'f2', name: 'FCDO', funder_type: 'FCDO', indirect_rate: 15,
        min_award: 50000, max_award: 500000,
        focus_areas: ['Girls Education', 'Governance', 'Economic Growth'],
        past_awards: [
          { title: 'Girls STEM Program Bangladesh', amount: 220000, year: 2024, theme: 'Girls Education' },
          { title: 'Local Governance Reform', amount: 180000, year: 2023, theme: 'Governance' },
          { title: 'SME Development Fund', amount: 300000, year: 2022, theme: 'Economic Growth' },
        ]
      },
      {
        id: 'f3', name: 'UN Women', funder_type: 'UN', indirect_rate: 7,
        min_award: 50000, max_award: 300000,
        focus_areas: ['Gender Equality', 'Economic Empowerment', 'SGBV Prevention'],
        past_awards: [
          { title: 'Women Entrepreneurs Network', amount: 125000, year: 2024, theme: 'Economic Empowerment' },
          { title: 'Safe Cities Initiative', amount: 98000, year: 2023, theme: 'SGBV Prevention' },
          { title: 'Gender Data Collection', amount: 75000, year: 2023, theme: 'Research' },
        ]
      },
      {
        id: 'f4', name: 'World Bank', funder_type: 'WorldBank', indirect_rate: 13,
        min_award: 200000, max_award: 5000000,
        focus_areas: ['Infrastructure', 'Digital Economy', 'Financial Inclusion'],
        past_awards: [
          { title: 'Digital Financial Services', amount: 500000, year: 2024, theme: 'FinTech' },
          { title: 'Rural Infrastructure', amount: 1200000, year: 2023, theme: 'Infrastructure' },
          { title: 'Youth Employment', amount: 450000, year: 2022, theme: 'Employment' },
        ]
      },
      {
        id: 'f5', name: 'Gates Foundation', funder_type: 'Gates', indirect_rate: 0,
        min_award: 100000, max_award: 3000000,
        focus_areas: ['Global Health', 'Nutrition', 'Agricultural Development'],
        past_awards: [
          { title: 'Maternal Health Bangladesh', amount: 850000, year: 2024, theme: 'Health' },
          { title: 'Smallholder Farmer Support', amount: 620000, year: 2023, theme: 'Agriculture' },
          { title: 'Child Nutrition Program', amount: 430000, year: 2022, theme: 'Nutrition' },
        ]
      },
      {
        id: 'f6', name: 'Other Donors', funder_type: 'Other', indirect_rate: 15,
        min_award: 10000, max_award: 500000,
        focus_areas: ['Community Development', 'Environment', 'Humanitarian'],
        past_awards: [
          { title: 'Community Water Project', amount: 75000, year: 2024, theme: 'WASH' },
          { title: 'Environmental Awareness', amount: 45000, year: 2023, theme: 'Environment' },
          { title: 'Disaster Response', amount: 120000, year: 2023, theme: 'Humanitarian' },
        ]
      },
    ],
    rfps: [
      {
        id: 'rfp1',
        title: 'USAID Bangladesh Climate Resilience Program',
        funder_name: 'USAID',
        funder_type: 'USAID',
        raw_text: 'USAID Bangladesh seeks proposals for a climate resilience program...',
        deadline: daysFromNow(30),
        budget_ceiling: 400000,
        page_limit: 15,
        loi_required: false,
        loi_deadline: null,
        status: 'active',
        created_at: new Date().toISOString(),
      },
      {
        id: 'rfp2',
        title: 'FCDO Girls Education Innovation Grant',
        funder_name: 'FCDO',
        funder_type: 'FCDO',
        raw_text: 'FCDO invites concept notes for a letter of intent for girls education...',
        deadline: daysFromNow(10),
        budget_ceiling: 250000,
        page_limit: 12,
        loi_required: true,
        loi_deadline: daysFromNow(-20),
        status: 'active',
        created_at: new Date().toISOString(),
      },
      {
        id: 'rfp3',
        title: 'UN Women Economic Empowerment Tender',
        funder_name: 'UN Women',
        funder_type: 'UN',
        raw_text: 'UN Women seeks implementing partners for women economic empowerment...',
        deadline: daysFromNow(60),
        budget_ceiling: 150000,
        page_limit: 10,
        loi_required: false,
        loi_deadline: null,
        status: 'active',
        created_at: new Date().toISOString(),
      },
    ],
    requirements: [
      // RFP 1 requirements
      { id: 'r1', rfp_id: 'rfp1', req_id: 'R-01', text: 'Describe the specific climate vulnerabilities affecting target communities in Dhaka and Chittagong divisions', mandatory: true, section: 'Problem Statement', word_limit: 500, status: 'complete', assignee: 'Rahela' },
      { id: 'r2', rfp_id: 'rfp1', req_id: 'R-02', text: 'Outline a Theory of Change linking project activities to climate resilience outcomes', mandatory: true, section: 'Methodology', word_limit: 600, status: 'in_progress', assignee: 'Karim' },
      { id: 'r3', rfp_id: 'rfp1', req_id: 'R-03', text: 'Provide a gender-responsive approach to climate adaptation', mandatory: true, section: 'Methodology', word_limit: 400, status: 'unaddressed', assignee: '' },
      { id: 'r4', rfp_id: 'rfp1', req_id: 'R-04', text: 'Detailed M&E framework with SMART indicators', mandatory: true, section: 'Evaluation Plan', word_limit: 500, status: 'in_progress', assignee: 'Nusrat' },
      { id: 'r5', rfp_id: 'rfp1', req_id: 'R-05', text: 'Organizational capacity and relevant past experience (last 5 years)', mandatory: true, section: 'Org Capacity', word_limit: 400, status: 'unaddressed', assignee: '' },
      { id: 'r6', rfp_id: 'rfp1', req_id: 'R-06', text: 'Detailed budget with justification for all line items', mandatory: true, section: 'Budget Narrative', word_limit: 300, status: 'unaddressed', assignee: 'Tanvir' },
      { id: 'r7', rfp_id: 'rfp1', req_id: 'R-07', text: 'Community engagement and local ownership strategy', mandatory: true, section: 'Methodology', word_limit: 350, status: 'unaddressed', assignee: '' },
      { id: 'r8', rfp_id: 'rfp1', req_id: 'R-08', text: 'Risk management plan with mitigation strategies', mandatory: true, section: 'Methodology', word_limit: 300, status: 'unaddressed', assignee: '' },
      { id: 'r9', rfp_id: 'rfp1', req_id: 'R-09', text: 'Executive summary (1 page maximum)', mandatory: false, section: 'Executive Summary', word_limit: 300, status: 'unaddressed', assignee: '' },
      { id: 'r10', rfp_id: 'rfp1', req_id: 'R-10', text: 'Work plan with quarterly milestones for 3-year period', mandatory: false, section: 'Methodology', word_limit: 400, status: 'unaddressed', assignee: '' },
      { id: 'r11', rfp_id: 'rfp1', req_id: 'R-11', text: 'List of key personnel with CVs', mandatory: false, section: 'Org Capacity', word_limit: 200, status: 'unaddressed', assignee: '' },
      { id: 'r12', rfp_id: 'rfp1', req_id: 'R-12', text: 'Environmental compliance statement', mandatory: false, section: 'Methodology', word_limit: 150, status: 'unaddressed', assignee: '' },
      // RFP 2 requirements
      { id: 'r13', rfp_id: 'rfp2', req_id: 'R-01', text: 'Situation analysis of girls education barriers in target area', mandatory: true, section: 'Problem Statement', word_limit: 500, status: 'complete', assignee: 'Rahela' },
      { id: 'r14', rfp_id: 'rfp2', req_id: 'R-02', text: 'Innovative approach to increase girls school retention', mandatory: true, section: 'Methodology', word_limit: 600, status: 'complete', assignee: 'Karim' },
      { id: 'r15', rfp_id: 'rfp2', req_id: 'R-03', text: 'Community and parental engagement strategy', mandatory: true, section: 'Methodology', word_limit: 400, status: 'in_progress', assignee: 'Nusrat' },
      { id: 'r16', rfp_id: 'rfp2', req_id: 'R-04', text: 'Safeguarding policy and child protection measures', mandatory: true, section: 'Methodology', word_limit: 300, status: 'unaddressed', assignee: '' },
      { id: 'r17', rfp_id: 'rfp2', req_id: 'R-05', text: 'Budget breakdown and value for money justification', mandatory: true, section: 'Budget Narrative', word_limit: 400, status: 'unaddressed', assignee: 'Tanvir' },
      { id: 'r18', rfp_id: 'rfp2', req_id: 'R-06', text: 'Results framework with output and outcome indicators', mandatory: true, section: 'Evaluation Plan', word_limit: 400, status: 'complete', assignee: 'Nusrat' },
      { id: 'r19', rfp_id: 'rfp2', req_id: 'R-07', text: 'Organizational registration and financial audit (last 2 years)', mandatory: true, section: 'Org Capacity', word_limit: 200, status: 'unaddressed', assignee: '' },
      { id: 'r20', rfp_id: 'rfp2', req_id: 'R-08', text: 'Exit strategy and sustainability plan', mandatory: true, section: 'Methodology', word_limit: 300, status: 'unaddressed', assignee: '' },
      { id: 'r21', rfp_id: 'rfp2', req_id: 'R-09', text: 'Theory of Change diagram', mandatory: false, section: 'Methodology', word_limit: 200, status: 'unaddressed', assignee: '' },
      { id: 'r22', rfp_id: 'rfp2', req_id: 'R-10', text: 'Past experience with FCDO-funded programs', mandatory: false, section: 'Org Capacity', word_limit: 300, status: 'unaddressed', assignee: '' },
      // RFP 3 requirements
      { id: 'r23', rfp_id: 'rfp3', req_id: 'R-01', text: 'Analysis of economic barriers facing women in target communities', mandatory: true, section: 'Problem Statement', word_limit: 500, status: 'complete', assignee: 'Rahela' },
      { id: 'r24', rfp_id: 'rfp3', req_id: 'R-02', text: 'Skills training and market linkage approach', mandatory: true, section: 'Methodology', word_limit: 500, status: 'in_progress', assignee: 'Karim' },
      { id: 'r25', rfp_id: 'rfp3', req_id: 'R-03', text: 'Gender transformative approach and GBV integration', mandatory: true, section: 'Methodology', word_limit: 400, status: 'unaddressed', assignee: '' },
      { id: 'r26', rfp_id: 'rfp3', req_id: 'R-04', text: 'Partnership with private sector and financial institutions', mandatory: true, section: 'Methodology', word_limit: 300, status: 'unaddressed', assignee: '' },
      { id: 'r27', rfp_id: 'rfp3', req_id: 'R-05', text: 'Monitoring, Evaluation, Accountability and Learning (MEAL) framework', mandatory: true, section: 'Evaluation Plan', word_limit: 400, status: 'unaddressed', assignee: 'Nusrat' },
      { id: 'r28', rfp_id: 'rfp3', req_id: 'R-06', text: 'Budget with UN Women format compliance', mandatory: true, section: 'Budget Narrative', word_limit: 300, status: 'unaddressed', assignee: 'Tanvir' },
      { id: 'r29', rfp_id: 'rfp3', req_id: 'R-07', text: 'Organizational profile and UN Women experience', mandatory: true, section: 'Org Capacity', word_limit: 300, status: 'unaddressed', assignee: '' },
      { id: 'r30', rfp_id: 'rfp3', req_id: 'R-08', text: 'Data protection and beneficiary consent policy', mandatory: false, section: 'Methodology', word_limit: 200, status: 'unaddressed', assignee: '' },
    ],
    sections: [
      { id: 's1', rfp_id: 'rfp1', section_name: 'Executive Summary', draft_text: '', word_count: 0, word_limit: 300, assignee: '', status: 'unassigned' },
      { id: 's2', rfp_id: 'rfp1', section_name: 'Problem Statement', draft_text: 'Bangladesh faces severe climate vulnerabilities, with over 30 million people exposed to flooding, cyclones, and sea-level rise annually. In Dhaka and Chittagong divisions, urban flooding affects 60% of low-income communities, disrupting livelihoods and increasing food insecurity by 40% during peak flood seasons. Without targeted intervention, climate-related losses are projected to cost Bangladesh 2% of GDP annually by 2030.', word_count: 68, word_limit: 500, assignee: 'Rahela', status: 'complete' },
      { id: 's3', rfp_id: 'rfp1', section_name: 'Methodology', draft_text: 'Our three-phased approach integrates community-led climate adaptation with technical capacity building...', word_count: 15, word_limit: 600, assignee: 'Karim', status: 'in_progress' },
      { id: 's4', rfp_id: 'rfp1', section_name: 'Budget Narrative', draft_text: '', word_count: 0, word_limit: 300, assignee: 'Tanvir', status: 'unassigned' },
      { id: 's5', rfp_id: 'rfp1', section_name: 'Evaluation Plan', draft_text: '', word_count: 0, word_limit: 500, assignee: 'Nusrat', status: 'in_progress' },
      { id: 's6', rfp_id: 'rfp1', section_name: 'Org Capacity', draft_text: '', word_count: 0, word_limit: 400, assignee: '', status: 'unassigned' },
    ],
    budgetItems: [
      { id: 'b1', rfp_id: 'rfp1', category: 'Personnel', description: 'Project Manager (100% FTE, 36 months)', amount: 72000 },
      { id: 'b2', rfp_id: 'rfp1', category: 'Personnel', description: 'Climate Specialist (50% FTE, 36 months)', amount: 36000 },
      { id: 'b3', rfp_id: 'rfp1', category: 'Travel', description: 'Field visits to target communities', amount: 18000 },
      { id: 'b4', rfp_id: 'rfp1', category: 'Equipment', description: 'Weather monitoring equipment', amount: 25000 },
      { id: 'b5', rfp_id: 'rfp1', category: 'Other', description: 'Community training materials', amount: 12000 },
    ],
    auditLog: [
      { id: 'a1', event_type: 'rfp_extraction', rfp_id: 'rfp1', req_ids: ['R-01','R-02','R-03','R-04','R-05','R-06','R-07','R-08'], agent_name: 'Agent A — RFP Extractor', input_summary: 'USAID Bangladesh Climate Resilience Program RFP text (4,200 chars)', output_summary: 'Extracted 12 requirements, 8 mandatory. Funder: USAID. Deadline: 30 days.', score: null, kb_rule: 'KB-01, KB-05', timestamp: new Date(Date.now() - 3600000).toISOString() },
      { id: 'a2', event_type: 'section_draft', rfp_id: 'rfp1', req_ids: ['R-01'], agent_name: 'Agent B — Section Drafter', input_summary: 'Problem Statement, 500 words, Rahela, USAID', output_summary: 'Generated 68-word draft addressing climate vulnerabilities in Dhaka/Chittagong', score: null, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 3200000).toISOString() },
      { id: 'a3', event_type: 'readiness_score', rfp_id: 'rfp1', req_ids: ['R-01'], agent_name: 'Agent C — Readiness Scorer', input_summary: '12 requirements, 1 complete, 2 in progress', output_summary: 'Score: 12.5% (1/8 mandatory addressed). Status: red. Gaps: R-02 through R-08.', score: 12.5, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 2800000).toISOString() },
      { id: 'a4', event_type: 'rfp_extraction', rfp_id: 'rfp2', req_ids: ['R-01','R-02','R-03','R-04','R-05','R-06','R-07','R-08'], agent_name: 'Agent A — RFP Extractor', input_summary: 'FCDO Girls Education Innovation Grant RFP text (3,800 chars)', output_summary: 'Extracted 10 requirements, 9 mandatory. LOI required. Funder: FCDO.', score: null, kb_rule: 'KB-01, KB-06', timestamp: new Date(Date.now() - 7200000).toISOString() },
      { id: 'a5', event_type: 'section_draft', rfp_id: 'rfp2', req_ids: ['R-01'], agent_name: 'Agent B — Section Drafter', input_summary: 'Problem Statement, 500 words, Rahela, FCDO', output_summary: 'Generated 320-word draft on girls education barriers', score: null, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 6800000).toISOString() },
      { id: 'a6', event_type: 'section_draft', rfp_id: 'rfp2', req_ids: ['R-02'], agent_name: 'Agent B — Section Drafter', input_summary: 'Methodology — innovation approach, 600 words, Karim, FCDO', output_summary: 'Generated 480-word draft on girls school retention innovations', score: null, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 6400000).toISOString() },
      { id: 'a7', event_type: 'readiness_score', rfp_id: 'rfp2', req_ids: ['R-01','R-02','R-06'], agent_name: 'Agent C — Readiness Scorer', input_summary: '10 requirements, 3 complete, 1 in progress', output_summary: 'Score: 33.3% (3/9 mandatory addressed). Status: red. Gaps: R-03, R-04, R-05, R-07, R-08.', score: 33.3, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 6000000).toISOString() },
      { id: 'a8', event_type: 'budget_validation', rfp_id: 'rfp1', req_ids: [], agent_name: 'Agent D — Budget Validator', input_summary: 'USAID, ceiling $400,000, 5 line items, subtotal $163,000', output_summary: 'Indirect (26%): $42,380. Total: $205,380. Status: within_ceiling.', score: null, kb_rule: 'KB-03, KB-04', timestamp: new Date(Date.now() - 1800000).toISOString() },
      { id: 'a9', event_type: 'rfp_extraction', rfp_id: 'rfp3', req_ids: ['R-01','R-02','R-03','R-04','R-05','R-06','R-07'], agent_name: 'Agent A — RFP Extractor', input_summary: 'UN Women Economic Empowerment Tender RFP text (3,200 chars)', output_summary: 'Extracted 8 requirements, 7 mandatory. Funder: UN. Indirect rate: 7%.', score: null, kb_rule: 'KB-01, KB-03', timestamp: new Date(Date.now() - 86400000).toISOString() },
      { id: 'a10', event_type: 'section_draft', rfp_id: 'rfp3', req_ids: ['R-01'], agent_name: 'Agent B — Section Drafter', input_summary: 'Problem Statement, 500 words, Rahela, UN', output_summary: 'Generated 390-word draft on women economic barriers', score: null, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 82800000).toISOString() },
      { id: 'a11', event_type: 'readiness_score', rfp_id: 'rfp3', req_ids: ['R-01'], agent_name: 'Agent C — Readiness Scorer', input_summary: '8 requirements, 1 complete, 1 in progress', output_summary: 'Score: 14.3% (1/7 mandatory addressed). Status: red.', score: 14.3, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 79200000).toISOString() },
      { id: 'a12', event_type: 'section_draft', rfp_id: 'rfp1', req_ids: ['R-04'], agent_name: 'Agent B — Section Drafter', input_summary: 'Evaluation Plan, 500 words, Nusrat, USAID', output_summary: 'Generated 410-word M&E framework with SMART indicators', score: null, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 900000).toISOString() },
      { id: 'a13', event_type: 'budget_validation', rfp_id: 'rfp2', req_ids: [], agent_name: 'Agent D — Budget Validator', input_summary: 'FCDO, ceiling £250,000, estimated subtotal £180,000', output_summary: 'Indirect (15%): £27,000. Total: £207,000. Status: within_ceiling.', score: null, kb_rule: 'KB-03, KB-04', timestamp: new Date(Date.now() - 5400000).toISOString() },
      { id: 'a14', event_type: 'readiness_score', rfp_id: 'rfp1', req_ids: ['R-01','R-02'], agent_name: 'Agent C — Readiness Scorer', input_summary: '12 requirements, 1 complete, 2 in progress', output_summary: 'Score: 12.5%. Gaps: R-03, R-05, R-06, R-07, R-08.', score: 12.5, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 500000).toISOString() },
      { id: 'a15', event_type: 'section_draft', rfp_id: 'rfp3', req_ids: ['R-02'], agent_name: 'Agent B — Section Drafter', input_summary: 'Methodology, 500 words, Karim, UN Women', output_summary: 'Generated 350-word draft on skills training and market linkage', score: null, kb_rule: 'KB-02', timestamp: new Date(Date.now() - 75600000).toISOString() },
    ],
  }
}
