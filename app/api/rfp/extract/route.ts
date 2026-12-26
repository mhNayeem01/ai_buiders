import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const KB = `KB-01: Every mandatory requirement must map to at least one response section.
KB-02: Readiness Score = (mandatory addressed / total mandatory) × 100. ≥85=green, 60-84=amber, <60=red.
KB-03: Indirect rates: USAID=26%, UN=7%, FCDO=15%, WorldBank=13%, Gates=0%, Other=15%.
KB-04: Total budget must not exceed ceiling. Warn if subtotal > ceiling × 1.05.
KB-05: Page defaults: total 15p; exec summary 1p; problem 3p; methodology 5p; budget 2p; org 2p; eval 2p.
KB-06: LOI required if RFP contains "letter of intent", "concept note", or "expression of interest". LOI deadline = main deadline - 30 days.
KB-07: Co-applicant required → add "Partnership Agreement" to document checklist.`

export async function POST(req: NextRequest) {
  try {
    const { text, funder_type } = await req.json()
    if (!text || text.length < 50) return NextResponse.json({ error: 'Text too short' }, { status: 400 })

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      // Mock response when no API key
      return NextResponse.json({
        funder_name: funder_type || 'Unknown Funder',
        deadline: new Date(Date.now() + 30 * 86400000).toISOString(),
        budget_ceiling: 300000,
        loi_required: text.toLowerCase().includes('letter of intent') || text.toLowerCase().includes('concept note'),
        kb_rule: 'KB-01, KB-05, KB-06',
        requirements: [
          { req_id: 'R-01', text: 'Problem statement and needs assessment', mandatory: true, section: 'Problem Statement', word_limit: 500 },
          { req_id: 'R-02', text: 'Project methodology and approach', mandatory: true, section: 'Methodology', word_limit: 600 },
          { req_id: 'R-03', text: 'Monitoring and evaluation framework', mandatory: true, section: 'Evaluation Plan', word_limit: 400 },
          { req_id: 'R-04', text: 'Budget narrative and justification', mandatory: true, section: 'Budget Narrative', word_limit: 300 },
          { req_id: 'R-05', text: 'Organizational capacity and experience', mandatory: true, section: 'Org Capacity', word_limit: 300 },
          { req_id: 'R-06', text: 'Gender equality and inclusion approach', mandatory: true, section: 'Methodology', word_limit: 300 },
          { req_id: 'R-07', text: 'Risk management plan', mandatory: false, section: 'Methodology', word_limit: 200 },
          { req_id: 'R-08', text: 'Executive summary', mandatory: false, section: 'Executive Summary', word_limit: 300 },
        ]
      })
    }

    const client = new Anthropic({ apiKey })
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      system: `You are an expert grant proposal analyst. Extract structured requirements from RFP text.

KNOWLEDGE BASE:
${KB}

Apply KB-01, KB-05, KB-06 for this extraction. Always cite which KB rules you used.

Output ONLY valid JSON with this exact schema:
{
  "funder_name": string,
  "deadline": "ISO8601 date or null",
  "budget_ceiling": number or null,
  "loi_required": boolean,
  "kb_rule": "KB-XX, KB-XX",
  "requirements": [
    {"req_id":"R-01","text":"...","mandatory":true,"section":"Problem Statement","word_limit":500}
  ]
}

Sections must be one of: Executive Summary, Problem Statement, Methodology, Budget Narrative, Org Capacity, Evaluation Plan.
Extract 5-12 requirements. Mark truly critical ones as mandatory.`,
      messages: [{ role: 'user', content: `Funder type: ${funder_type}\n\nRFP Text:\n${text.slice(0, 6000)}` }]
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
