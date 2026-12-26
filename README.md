# GrantPilot — AI Grant & RFP Automation Platform

> Built for the **International AI Builders Congress 2026** · "Zero to Launch" Challenge

GrantPilot turns 40-hour RFP responses into 8-hour wins using 4 specialized AI agents. Built for NGOs in Dhaka, scaling to Kenya, India, and the UK.

---

## Live Demo

| Role | Link |
|------|------|
| Grant Writer | `/demo-user` → auto-logs in as Rahela (manager) |
| Admin | `/demo-admin` → auto-logs in as Dina (admin) |

No login required. Sample data preloaded.

---

## Deploy on Vercel (30 seconds)

1. Push this folder to a GitHub repo
2. Import on [vercel.com/new](https://vercel.com/new)
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Deploy — done

> **Works without an API key** — all AI routes fall back to realistic mock data for demo purposes.

---

## AI Agents

| Agent | Role | Model |
|-------|------|-------|
| Agent A | RFP Extractor — parses raw text into compliance matrix | claude-sonnet-4-6 |
| Agent B | Section Drafter — writes 200–600 word proposal sections | claude-sonnet-4-6 |
| Agent C | Readiness Scorer — calculates 0–100% readiness, lists gaps | Rule-based |
| Agent D | Budget Validator — applies funder-specific indirect rates | Rule-based |

---

## Features (F1–F9)

- **F1** RFP Ingestion & Compliance Matrix
- **F2** AI Section Drafter with human review gate
- **F3** Readiness Score (SVG gauge, green ≥85%)
- **F4** Funder Intelligence (past awards, indirect rates)
- **F5** Team Assignment per section
- **F6** Budget Builder + AI Validator
- **F7** Funder Profile page
- **F8** Submission Package Assembler
- **F9** Full Audit Trail (append-only)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI | Anthropic SDK (`claude-sonnet-4-6`) |
| State | React Context + localStorage |
| Deployment | Vercel (serverless) |

---

## Knowledge Base Rules

7 rules embedded in every AI prompt:

- KB-01 Compliance Matrix format
- KB-02 Readiness Score formula
- KB-03 Indirect rates (USAID 26%, UN 7%, FCDO 15%, WorldBank 13%)
- KB-04 Budget ceiling enforcement
- KB-05 Page/word defaults by section
- KB-06 LOI detection rules
- KB-07 Co-applicant eligibility

---

## Project Structure

```
grantpilot/
├── app/                   # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── app/               # Dashboard + RFP workspace
│   ├── api/               # AI agent routes
│   ├── audit/             # Audit trail
│   ├── admin/             # Admin panel
│   └── ...
├── components/
│   └── Navbar.tsx
├── lib/
│   ├── types.ts           # TypeScript interfaces
│   ├── seed-data.ts       # Demo data (3 RFPs, 5 team members)
│   └── store.tsx          # React Context + useReducer
└── vercel.json
```

---

*All financial figures are projections. GrantPilot does not replace legal or compliance review.*
