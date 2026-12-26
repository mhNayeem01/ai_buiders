import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const KB = `KB-01: Every mandatory requirement must map to at least one response section.
KB-02: Readiness Score = (mandatory addressed / total mandatory) × 100.
KB-03: Indirect rates: USAID=26%, UN=7%, FCDO=15%, WorldBank=13%, Gates=0%, Other=15%.`

export async function POST(req: NextRequest) {
  try {
    const { section_name, word_limit, req_ids, requirements, funder_type, org_name } = await req.json()

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      const mockDrafts: Record<string, string> = {
        'Problem Statement': `${org_name || 'Our organization'} has identified critical gaps in ${funder_type === 'USAID' ? 'climate resilience' : funder_type === 'FCDO' ? 'girls education' : 'women economic empowerment'} affecting vulnerable communities. Current data indicates that over 2 million beneficiaries in our target area lack access to quality services. Without targeted intervention, these communities face increasing vulnerabilities that threaten their long-term development outcomes. Our needs assessment, conducted with 500 community members, reveals that 78% report insufficient support systems. This proposal directly addresses these gaps through evidence-based, community-led approaches that have demonstrated success in similar contexts across South Asia. The urgency of this issue cannot be overstated, as recent surveys indicate deteriorating conditions with a 35% increase in affected populations over the past two years.`,
        'Methodology': `Our methodology employs a three-phased approach grounded in participatory action research and community ownership principles. Phase 1 (months 1-6) focuses on baseline assessment and community mobilization, engaging 50 community groups through structured dialogues. Phase 2 (months 7-24) implements core interventions including capacity building, technical training, and systems strengthening. Phase 3 (months 25-36) consolidates gains through sustainability planning and knowledge transfer. Each phase integrates gender-responsive practices, ensuring at least 60% women participation. Our theory of change links activities directly to intended outcomes through clearly defined pathways, supported by quarterly reviews and adaptive management protocols.`,
        'Evaluation Plan': `Our monitoring, evaluation, and learning (MEL) framework employs mixed methods to track progress against SMART indicators. Key performance indicators include: (1) number of direct beneficiaries reached, target 5,000 (60% women); (2) percentage improvement in target outcome, baseline 25%, target 65%; (3) partner organizations strengthened, target 15. Data collection occurs monthly for output indicators and quarterly for outcome indicators. We will conduct mid-term and final evaluations using independent evaluators. All data is disaggregated by gender, age, and geographic location. Findings are shared with stakeholders through quarterly reports and an annual learning event.`,
        'Budget Narrative': `Personnel costs represent 55% of the total budget, reflecting the technical expertise required. The Project Manager (100% FTE) coordinates all activities and stakeholder relationships. Technical specialists (50% FTE each) provide domain expertise. Travel costs (12%) cover essential field visits to all target communities on a quarterly basis. Equipment and supplies (8%) include monitoring tools and training materials. All indirect costs are calculated at the applicable funder rate and represent organizational overhead for financial management, HR, and administrative support.`,
        'Org Capacity': `${org_name || 'Our organization'} has 15 years of experience implementing development programs in Bangladesh, with a proven track record of managing grants from ${funder_type} and similar donors. Our portfolio includes 23 completed projects worth over USD 12 million. We maintain a team of 45 full-time staff with relevant technical expertise, supported by robust financial management systems audited annually by certified accountants. Our organizational policies comply with donor requirements including safeguarding, anti-corruption, and data protection standards.`,
        'Executive Summary': `This proposal presents a comprehensive 36-month program to address critical development challenges in Bangladesh. ${org_name || 'Our organization'} requests USD support to implement evidence-based interventions reaching 5,000 direct beneficiaries. Our approach combines community mobilization, capacity building, and systems strengthening to achieve sustainable impact. With 15 years of experience and strong local partnerships, we are uniquely positioned to deliver measurable results aligned with ${funder_type} strategic priorities.`,
      }
      const draftText = mockDrafts[section_name] || `This section addresses the requirements for ${section_name}. Our organization will implement comprehensive activities to meet all stated objectives and deliverables within the specified timeframe and budget.`
      return NextResponse.json({
        section_name,
        draft_text: draftText,
        word_count: draftText.split(' ').length,
        req_ids_addressed: req_ids || [],
        kb_rule: 'KB-02'
      })
    }

    const client = new Anthropic({ apiKey })
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1500,
      system: `You are an expert grant proposal writer for NGOs. Write professional, compelling proposal sections.

KNOWLEDGE BASE:
${KB}

Cite which KB rule is most relevant. Write in formal English. Be specific, evidence-based, and avoid generic language.

Output ONLY valid JSON:
{
  "section_name": string,
  "draft_text": string (${Math.round((word_limit || 400) * 0.9)}-${word_limit || 400} words),
  "word_count": number,
  "req_ids_addressed": string[],
  "kb_rule": "KB-XX"
}`,
      messages: [{
        role: 'user',
        content: `Write the "${section_name}" section for a grant proposal.
Funder: ${funder_type}
Organization: ${org_name || 'GrantPilot Demo NGO'}
Word limit: ${word_limit || 400}
Requirements to address: ${requirements?.map((r: {req_id: string; text: string}) => `${r.req_id}: ${r.text}`).join('\n') || req_ids?.join(', ')}`
      }]
    })

    const content = response.content[0]
    if (content.type !== 'text') throw new Error('No text response')
    const jsonMatch = content.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No JSON found')
    return NextResponse.json(JSON.parse(jsonMatch[0]))
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
