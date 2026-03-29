// ── Color tokens ─────────────────────────────────────────────
export const C = {
  bg:          '#F7F2EA',
  forest:      '#1B3828',
  forestLight: '#2A5040',
  amber:       '#D4832A',
  amberLight:  '#FDF3E3',
  rust:        '#A84B2F',
  rustLight:   '#FDECEA',
  sage:        '#4A6741',
  sageLight:   '#EBF2E8',
  muted:       '#7A6F5E',
  border:      '#D6C9B4',
  dark:        '#111111',
  white:       '#FFFFFF',
  card:        '#FFFDF8',
}

// ── Style helpers ─────────────────────────────────────────────
export const btn = (bg, color = '#fff', extra = {}) => ({
  background: bg,
  color,
  border: 'none',
  borderRadius: 8,
  padding: '11px 22px',
  fontWeight: 700,
  fontSize: 14,
  cursor: 'pointer',
  display: 'inline-block',
  textDecoration: 'none',
  lineHeight: 1,
  transition: 'opacity .15s',
  ...extra,
})

export const card = (extra = {}) => ({
  background: C.card,
  border: `1px solid ${C.border}`,
  borderRadius: 12,
  padding: '20px 24px',
  ...extra,
})

export const tag = (color = C.forest) => ({
  background: `${color}18`,
  color,
  border: `1px solid ${color}30`,
  borderRadius: 20,
  padding: '3px 11px',
  fontSize: 12,
  fontWeight: 700,
  display: 'inline-block',
})

export const input = (extra = {}) => ({
  width: '100%',
  border: `1.5px solid ${C.border}`,
  borderRadius: 8,
  padding: '9px 13px',
  fontSize: 14,
  background: C.white,
  color: C.dark,
  outline: 'none',
  ...extra,
})

export const container = {
  maxWidth: 1100,
  margin: '0 auto',
  padding: '0 24px',
}

export const serif = { fontFamily: "'Playfair Display', serif" }

// ── Data status labels ────────────────────────────────────────
// verified   = org/program confirmed real; details checked against official site
// curated    = org is real; specific hours/pay are best-available estimates — verify directly
export const DATA_STATUS = {
  VERIFIED: 'verified',
  CURATED:  'curated',
}

// ── Seed job listings ─────────────────────────────────────────
// Source: rva.gov, girlsforachange.org, art180.org, reestablishrichmond.org
// Last checked: March 2026. Always verify current availability directly.
export const SEED_JOBS = [
  {
    id: 1,
    title: 'Youth Works RVA — Summer Internship',
    employer: 'City of Richmond — Office of Community Wealth Building',
    location: 'City Hall, 900 E Broad St, Richmond',
    neighborhood: 'Downtown / Citywide placements',
    type: 'Summer',
    ageMin: 16,
    hours: '8-week program · Full-time summer',
    pay: 'Paid — rate set annually (contact OCWB)',
    transit: 'GRTC Pulse (Broad St) · Multiple routes downtown',
    description: 'The City of Richmond\'s official summer workforce program. Teens 16–24 are placed in paid internships with government agencies, businesses, nonprofits, and community orgs across Richmond. Includes job readiness training, mentorship, and career exploration. Must be a Richmond resident. Applications open annually — check rva.gov for current window.',
    requirements: [
      'Must be Richmond resident',
      'Ages 16–24 (virtual program available for 14–15)',
      'Work permit required',
      'Parental consent required',
      'Application required — see rva.gov',
    ],
    applyUrl: 'https://www.rva.gov/community-wealth-building/youth-engagement-services',
    tags: ['Summer', 'Paid', 'City program'],
    dataStatus: DATA_STATUS.VERIFIED,
    dataNote: 'Verified via rva.gov/community-wealth-building/youth-engagement-services · Applications for Summer 2026 open as of March 2026',
  },
  {
    id: 2,
    title: 'Girl Ambassador Program (GAP)',
    employer: 'Girls For A Change',
    location: '100 Buford Rd, North Chesterfield, VA 23235',
    neighborhood: 'North Chesterfield (near Richmond)',
    type: 'Internship',
    ageMin: 16,
    hours: 'Year-round · School year + summer components',
    pay: 'Stipends available · Scholarships for seniors',
    transit: 'Check GRTC Chesterfield routes — confirm with program',
    description: 'A four-year workforce development program for Black girls in grades 9–12. Participants receive hybrid skills training, leadership development, professional mentorship, and project management certification (PMI). Seniors are eligible for residential internships. Alumnae ages 18–22 can access continued internship opportunities. Free to participate.',
    requirements: [
      'Black girls in grades 9–12 (or alumnae 18–22)',
      'Application required',
      'Year-round commitment expected',
      'Contact GFAC directly for current cohort openings',
    ],
    applyUrl: 'https://girlsforachange.org/events-and-programs/',
    tags: ['Internship', 'Year-round', 'Leadership'],
    dataStatus: DATA_STATUS.VERIFIED,
    dataNote: 'Verified via girlsforachange.org · Program details current as of March 2026',
  },
  {
    id: 3,
    title: 'Atlas Arts Program — Teen Track',
    employer: 'Art 180',
    location: '114 W Marshall St, Richmond, VA',
    neighborhood: 'Downtown Richmond',
    type: 'Part-time',
    ageMin: 14,
    hours: 'School year + summer · Varies by program',
    pay: 'Free · GRTC passes provided to participants',
    transit: 'GRTC Pulse (Marshall St stop) · Routes 1, 3A/B/C',
    description: 'Art 180\'s Atlas programs offer structured arts programming for teens ages 14–19 including painting, drawing, digital animation, podcasting, poetry, fashion design, and audio production. Participants receive healthy snacks and GRTC bus passes. Programs run at Art 180 HQ and partnering community centers. Free for all participants.',
    requirements: [
      'Ages 14–19',
      'No experience required',
      'Registration required — contact Art 180',
      'Some programs have limited seats',
    ],
    applyUrl: 'https://art180.org',
    tags: ['Part-time', 'Arts', 'Age 14+', 'Free'],
    dataStatus: DATA_STATUS.VERIFIED,
    dataNote: 'Verified via reestablishrichmond.org resource directory · Contact: maurice@art180.org · (804) 233-4180',
  },
  {
    id: 4,
    title: 'Counselor-in-Training Program',
    employer: 'Richmond City Parks & Recreation',
    location: 'Multiple recreation centers across Richmond',
    neighborhood: 'Citywide',
    type: 'Summer',
    ageMin: 14,
    hours: '6-week training + summer camp shifts · Specific hours vary by site',
    pay: '$800 stipend on completion of all requirements',
    transit: 'Multiple GRTC routes — matched to your assigned rec center',
    description: 'Designed exclusively for 14–15 year olds who live in the City of Richmond and are enrolled in school. Participants complete 2.5-hour weekly training sessions for six weeks, earn First Aid and CPR certification, and assist counselors at summer camps. $800 stipend paid on meeting all attendance and conduct requirements.',
    requirements: [
      'Ages 14–15 only',
      'Must reside in City of Richmond',
      'Must be enrolled in school',
      'Must attend all 6 training sessions',
      'Work permit required',
      'Parental consent required',
    ],
    applyUrl: 'https://www.rva.gov/parks-recreation-community-facilities',
    tags: ['Summer', 'Age 14–15', 'Stipend', 'City program'],
    dataStatus: DATA_STATUS.VERIFIED,
    dataNote: 'Verified via reestablishrichmond.org youth resource directory · Contact Richmond Parks & Rec directly to confirm current application window',
  },
]

// ── Document checklist items ──────────────────────────────────
export const CHECKLIST_ITEMS = [
  {
    id: 'ssn',
    label: 'Social Security Card',
    detail: 'Your original SSC or a document showing your Social Security Number. Keep it somewhere safe — employers need this to put you on payroll.',
    official: null,
  },
  {
    id: 'id',
    label: 'Government-issued Photo ID',
    detail: 'A school ID, state-issued ID, or passport. You may need this when obtaining your work permit or during the hiring process.',
    official: null,
  },
  {
    id: 'permit',
    label: 'Work Permit (Employment Certificate)',
    detail: 'Required for ALL minors under 18 in Virginia. Get the blank form from your school guidance office. Your employer and parent must also complete sections before submitting. Virginia now uses an electronic system — ask your school or DOLI.',
    official: 'https://doli.virginia.gov/labor-law/youth-employment/',
  },
  {
    id: 'parent',
    label: 'Parental or Guardian Consent',
    detail: 'A parent or legal guardian must sign the work permit form. Without this signature, you cannot legally be employed in Virginia.',
    official: null,
  },
  {
    id: 'resume',
    label: 'Basic Resume (recommended)',
    detail: "List your school, GPA if you're proud of it, any clubs, sports, volunteer work, or babysitting. One page is perfect. First job? That's totally fine — include your skills and interests.",
    official: null,
  },
  {
    id: 'availability',
    label: 'Your Availability Written Out',
    detail: 'Know your school schedule and write down exactly when you can work. Employers appreciate teens who are clear about availability from day one.',
    official: null,
  },
]

// ── Virginia Youth Labor Law prompt for AI analysis ───────────
export const VA_LAW_SYSTEM_PROMPT = `You are a Virginia youth labor law compliance advisor for employers posting jobs for minors.
Analyze job descriptions and return structured guidance. Be helpful, specific, and direct.

Key Virginia Youth Employment Laws (Source: DOLI — doli.virginia.gov/labor-law/youth-employment/):
- ALL minors under 18 need a work permit (Employment Certificate) before starting work. Virginia uses an electronic system. Employer keeps a copy on file.
- Ages 14-15: Max 3 hrs/school day, 18 hrs/school week; 8 hrs/non-school day, 40 hrs/non-school week. No work before 7am or after 7pm (9pm June 1–Labor Day). Cannot work during school hours.
- Ages 16-17: No state hour caps, but federal FLSA may apply in some industries. Still need work permit + parental consent.
- Minimum employment age: 14 for most non-agricultural work.
- PROHIBITED for ALL minors under 18: manufacturing/mining, roofing, demolition, excavation, logging, sawmilling, meat packing/processing, exposure to radioactive substances, operating power-driven hoisting equipment, working in wrecking/demolition, driving on public roads as primary duty.
- ALSO PROHIBITED for under 16: cooking with open flames or commercial cooking equipment, baking, building/construction trades, operating most power-driven machinery, public messenger service after 9pm.
- Employers must post required DOLI notices at the worksite.
- Parental consent is part of the work permit process.

You must respond ONLY with a valid JSON object (no markdown fences, no preamble). Use this exact structure:
{
  "minimumAge": <number, the minimum legal age for this specific role based on tasks>,
  "ageRationale": "<1-2 sentences explaining why>",
  "hourRestrictions": "<what hour rules apply to this role for 14-15 year olds and for 16-17 year olds>",
  "prohibitedConcerns": [<array of strings — specific tasks in this JD that may be prohibited or need clarification; empty array if none>],
  "requiredSteps": [<array of strings — what the employer MUST do before this minor starts work>],
  "recommendations": [<array of strings — specific language to add or clarify in the JD to be compliant and attractive to teen applicants>],
  "complianceRisk": "<low | medium | high>",
  "summary": "<2-3 plain-language sentences summarizing the compliance picture for this role>"
}`
