# RVAWorks — Richmond Youth Employment Platform

A two-sided civic app connecting Richmond teens with first job opportunities, and helping employers navigate Virginia youth labor law.

## Setup (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Add your Anthropic API key
cp .env.example .env
# Edit .env and paste your key from https://console.anthropic.com

# 3. Run the dev server
npm run dev
```

Open http://localhost:5173

## What it does

**Teen side**
- Browse real Richmond job listings filtered by age and job type
- See transit routes to each job (GRTC)
- Interactive document checklist (work permit, SSN, ID, parental consent)
- Plain-language work permit step-by-step guide
- Links to official DOLI resources

**Employer side**
- Paste any job description
- Get instant AI analysis against Virginia youth labor law
- See minimum age, hour restrictions, prohibited task flags, and specific recommendations
- Post directly to the teen job board — listing appears immediately

## Tech stack

**Frontend**
- React 18 + Vite
- Mobile-responsive, no UI framework — custom component system

**Backend**
- Node.js + Express REST API
- SQLite (dev) — schema-ready for PostgreSQL in production
- JWT authentication for employer portal (bcryptjs + jsonwebtoken)
- Rate limiting on all sensitive endpoints (express-rate-limit)

**AI layer**
- Anthropic Claude claude-sonnet-4-20250514
- Two AI-powered features:
  1. JD Compliance Analyzer — employer pastes a job description,
     Claude analyzes it against Virginia youth labor law (DOLI rules)
     and returns structured JSON: minimum age, hour restrictions,
     prohibited task flags, compliance risk level, and plain-language
     recommendations
  2. Data Refresh Engine — admin-triggered endpoint fetches each
     program's official source URL, strips HTML, sends page content
     to Claude for structured extraction, diffs results against the
     database, and updates only changed fields — with full audit log

**Data**
- 30 curated Richmond youth job listings seeded from verified sources:
  rva.gov, girlsforachange.org, art180.org, bgcmr.org,
  partnershipforthefuture.org, reestablishrichmond.org,
  vcwcapital.com, ymcaofrichmond.org, and F2 hackathon research corpus
- Every listing carries a dataStatus (verified/curated), source URL,
  and last_checked timestamp
- Listings 90+ days old are flagged as potentially stale
- Private-sector listings (Raising Cane's, Target, Starbucks, etc.)
  sourced from Indeed, Glassdoor, Snagajob, and ZipRecruiter
  via the F2_opportunities_youth_employment.md research document
  provided by hackathon organizers

**Auth**
- Employer portal requires registration with org name, contact name,
  and work email — JWT session (7 days)
- Teen side is open access — no accounts, no PII stored

**Compliance**
- No personally identifiable information about minors stored (COPPA/FERPA)
- All AI analysis is guidance only — legal disclaimer on every output
- Official forms are linked, never reproduced
- Work permit guidance points to DOLI's official VAeECS portal

## Compliance notes
- No personal information about minors is stored
- Employer JD analysis is guidance only, not legal advice
- All job listings link to external apply pages — no applications handled in-app
- Work permit guidance links to official DOLI sources

## Next steps (post-hackathon)
- Add a lightweight backend (Express + SQLite) for job persistence
- Verify GRTC GTFS data and add real transit routing
- Partner with OCWB to seed real program listings
- Add employer verification step before listings go live
