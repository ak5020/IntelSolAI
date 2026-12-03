/**
 * ALL marketing copy for the page.
 *
 * Sections import from here and never hardcode strings, so every word on the
 * site is editable in one file without touching a component.
 */

// ---------------------------------------------------------------------------
// Site-wide
// ---------------------------------------------------------------------------

export const site = {
  name: 'IntelSol AI',
  domain: 'intelsolai.com',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://intelsolai.com',
  tagline: 'Intelligent Solutions',
  oneLiner:
    'AI automation and software engineering that turns AI into measurable business results.',
  /* Public-facing address only. The address that actually receives enquiries
     lives in CONTACT_TO_EMAIL, server-side, and never reaches the client. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'support@intelsolai.com',
  linkedin: 'https://www.linkedin.com/company/intelsolai',
} as const;

// ---------------------------------------------------------------------------
// S1 — Navigation
// ---------------------------------------------------------------------------

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Case studies', href: '#case-studies' },
  { label: 'Process', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

/**
 * The two calls to action, kept deliberately separate.
 *
 * `primaryCta` books time — it opens Calendly, for someone ready to talk now.
 * `contactCta` opens the form, for someone who would rather describe the
 * problem first. Pointing both at the same place would mean either asking a
 * stranger to put 30 minutes in the calendar with no context, or burying the
 * scheduler behind a form. They are different intents and get different doors.
 */
export const primaryCta = {
  label: 'Book a free AI audit',
  href: 'https://calendly.com/intelagen01/30min',
} as const;

export const contactCta = { label: 'Send an enquiry', href: '#contact' } as const;

// ---------------------------------------------------------------------------
// S2 — Hero
// ---------------------------------------------------------------------------

export const hero = {
  eyebrow: 'AI automation & software engineering',
  /* Split so each line can reveal on its own stagger step. */
  headingLines: ['Ship AI that', 'pays for itself'],
  sub: 'IntelSol builds agentic AI systems, voice agents, and workflow automation for startups, fintech, and B2B SaaS — engineered around your existing processes and measured against real business outcomes.',
  ctaPrimary: primaryCta,
  ctaSecondary: contactCta,
  pills: [
    'Agentic AI',
    'AI Agents',
    'Voice AI',
    'Workflow Automation',
    'RAG',
    'LLM Integrations',
  ],
  trustLine: [
    '6+ years product engineering',
    'Startups, Fintech & B2B SaaS',
    'OpenAI, Claude & Gemini',
  ],
} as const;

// ---------------------------------------------------------------------------
// S3 — Marquee
// ---------------------------------------------------------------------------

export const marquee = {
  tools: [
    'OpenAI',
    'Anthropic Claude',
    'Google Gemini',
    'n8n',
    'Make.com',
    'Zapier',
    'Twilio',
    'HubSpot',
    'Slack',
    'WhatsApp Business API',
    'Pinecone',
    'Supabase',
  ],
  outcomes: [
    'Lower cost per lead',
    '24/7 coverage',
    'Faster response times',
    'Fewer manual handoffs',
    'Higher qualification rates',
    'Cleaner CRM data',
  ],
} as const;

// ---------------------------------------------------------------------------
// S4 — Services
// ---------------------------------------------------------------------------

/** Icon keys map to exports in components/svg/icons.tsx. */
export const services = [
  {
    id: 'agentic',
    icon: 'agent',
    title: 'Agentic AI & Multi-Agent Systems',
    body: 'Autonomous agents that plan, use tools, and complete multi-step work with the right guardrails and human checkpoints.',
  },
  {
    id: 'voice',
    icon: 'voice',
    title: 'Voice AI Agents',
    body: 'Human-sounding agents that call, answer, qualify, and book — with live CRM sync and full call transcripts.',
  },
  {
    id: 'chat',
    icon: 'chat',
    title: 'AI Chatbots & Customer Support',
    body: 'Support across web, WhatsApp, and in-app that resolves real tickets instead of deflecting them.',
  },
  {
    id: 'workflow',
    icon: 'workflow',
    title: 'Workflow & Process Automation',
    body: 'n8n, Make.com, and Zapier pipelines that connect the tools you already run and remove manual handoffs.',
  },
  {
    id: 'crm',
    icon: 'crm',
    title: 'CRM, Sales & Marketing Automation',
    body: 'Lead capture, enrichment, scoring, follow-up sequences, and campaign reporting that maintain themselves.',
  },
  {
    id: 'rag',
    icon: 'rag',
    title: 'RAG & LLM Integrations',
    body: 'Retrieval systems on your own documents and data, integrated with OpenAI, Claude, or Gemini for accurate, grounded answers.',
  },
] as const;

export const servicesCopy = {
  eyebrow: 'What we build',
  heading: 'Systems, not experiments',
  sub: "Every build starts with your workflows — where the bottleneck is, what it costs you, and what an agent can take off your team's plate.",
} as const;

// ---------------------------------------------------------------------------
// S5 — Statistics
//
// TODO: CONFIRM REAL METRIC — every figure below is a realistic placeholder
// supplied at the client's request, not a measured IntelSol result. Replace
// with audited numbers before launch. Tracked in HANDOFF.md.
// ---------------------------------------------------------------------------

export const stats = [
  {
    id: 'followup',
    value: 60,
    suffix: '%',
    label: 'Reduction in manual follow-up time',
    animated: true,
  },
  {
    id: 'leads',
    value: 3,
    suffix: 'x',
    label: 'Increase in qualified leads per rep',
    animated: true,
  },
  {
    id: 'coverage',
    value: 0,
    suffix: '',
    staticValue: '24/7',
    label: 'Coverage across voice, chat, and WhatsApp',
    animated: false,
  },
  {
    id: 'response',
    value: 2,
    suffix: ' min',
    label: 'Average response time after automation',
    animated: true,
  },
] as const;

export const statsCopy = {
  eyebrow: 'Quantifiable impact',
  heading: 'Measured against the business, not the model',
} as const;

// ---------------------------------------------------------------------------
// S5b — Workflow canvas
//
// The node graph is a real pipeline, not decoration: this is the shape of a
// lead-handling system we would actually build. Positions live in the
// component because they are geometry, not copy.
// ---------------------------------------------------------------------------

export const workflowCopy = {
  eyebrow: 'Under the hood',
  heading: 'Logic you can point at',
  sub: 'Every system we ship is a graph you can read: what triggers it, which tools the agent may call, where it decides, and the exact point a human takes over. No black box.',
  /* Shown on the canvas chrome. */
  fileName: 'lead-pipeline',
  status: 'Running',
} as const;

/** Icon keys resolve against components/svg/icons.tsx. */
export const workflowNodes = [
  { id: 'trigger', icon: 'mail', title: 'New enquiry', meta: 'Webhook' },
  { id: 'enrich', icon: 'crm', title: 'Enrich & score', meta: 'Data lookup' },
  { id: 'agent', icon: 'agent', title: 'IntelSol Agent', meta: 'Tools + memory' },
  { id: 'reply', icon: 'chat', title: 'Draft reply', meta: 'LLM' },
  { id: 'qualify', icon: 'check', title: 'Qualify', meta: 'Your criteria' },
  { id: 'book', icon: 'calendar', title: 'Book meeting', meta: 'Calendar' },
  { id: 'sync', icon: 'sync', title: 'CRM sync', meta: 'Two-way' },
  { id: 'escalate', icon: 'user', title: 'Escalate', meta: 'Human handoff' },
] as const;

/** Model providers shown on the canvas rail. */
export const workflowStack = ['OpenAI', 'Anthropic Claude', 'Google Gemini'] as const;

// ---------------------------------------------------------------------------
// S6 — Products
//
// Two formats, and the ORDER MATTERS.
//
// MP4 is listed first, so every browser that can decode H.264 gets it. On the
// first two demos that also happens to be the smaller file — measured, the
// H.264 MP4 came out ~40% under the VP9 WebM at matched quality (SSIM 0.9957
// vs 0.9958, indistinguishable).
//
// The regulatory demo inverts the size relationship — 20.1 MB MP4 against a
// 10.7 MB WebM — but not the ordering, because it is not the same quality:
// content SSIM against the source is 0.9982 for the MP4 and 0.9935 for the
// WebM. VP9 is buying that size with softness, which is the wrong trade on a
// six-minute screen recording where the point is reading node labels. Pushing
// the WebM to CRF 30 cost 15% more bytes (12.3 MB) for +0.0012 SSIM, so CRF 34
// is what shipped. MP4 first still means best-quality-first.
//
// WebM is kept purely as a fallback: codec-stripped Chromium builds ship on
// several Linux distributions and cannot decode H.264 at all. Without the
// second source those visitors get no demo. The browser only ever downloads
// the first source it can play, so the fallback costs returning visitors
// nothing.
// ---------------------------------------------------------------------------

export const products = [
  {
    id: 'lead-qualification',
    title: 'AI Lead Qualification & Cold Calling Platform',
    body: 'An outbound voice agent that dials your list, qualifies against your criteria, handles objections, books meetings straight into the calendar, and writes every call back to the CRM.',
    tags: ['Voice AI', 'Outbound Sales', 'CRM Sync'],
    /* Native dimensions. The Bandicam overlay was removed in place with
       delogo over the build-console section only (0–23.3s). */
    width: 1920,
    height: 1080,
    poster: '/videos/ai-lead-qualification-demo-v2-poster.webp',
    sources: {
      mp4: '/videos/ai-lead-qualification-demo-v2.mp4',
      webm: '/videos/ai-lead-qualification-demo-v2.webm',
    },
    description:
      'Demo of the IntelSol AI Lead Qualification and Cold Calling Platform: an outbound voice agent that dials, qualifies, handles objections, books meetings and syncs to CRM.',
    uploadDate: '2026-12-01',
  },
  {
    id: 'whatsapp-commerce',
    title: '24/7 AI WhatsApp Assistant for Online Stores',
    body: 'Answers customers on WhatsApp around the clock: product and returns questions, order confirmations, live order status with courier and tracking, and complaints escalated to a person with the whole conversation attached. Every chat, escalation and COD check lands in one operations dashboard.',
    tags: ['WhatsApp Business API', '24/7 Customer Support', 'Order Automation'],
    /* Native dimensions. The WhatsApp half of the recording is letterboxed
       inside this 16:9 frame; the dashboard half fills it. The Bandicam and
       "Activate Windows" overlays were removed in place with delogo over the
       screen-recorded section only (0–83.6s). */
    width: 1920,
    height: 1080,
    poster: '/videos/ai-whatsapp-chatbot-demo-poster.webp',
    sources: {
      mp4: '/videos/ai-whatsapp-chatbot-demo.mp4',
      webm: '/videos/ai-whatsapp-chatbot-demo.webm',
    },
    /* JSON-LD VideoObject fields. */
    description:
      'Demo of the IntelSol AI 24/7 WhatsApp Assistant for Online Stores: answers to product and returns questions, order confirmation, live order tracking, complaint escalation to a human, and the operations dashboard behind it.',
    uploadDate: '2026-12-01',
  },
  {
    id: 'regulatory-compliance',
    title: 'Regulatory Change Impact Mapper',
    body: 'Built for Verilink Financial, an SEC-registered transfer agent. New SEC and Federal Register filings are ingested automatically, assessed by four specialist AI agents and a supervisor against Verilink’s own policies, contracts and incident history, then routed to a person to approve, modify or reject before anything happens.',
    tags: ['Multi-Agent AI', 'RegTech', 'Human-in-the-Loop'],
    /* Native dimensions — a desktop screen recording. Unlike the WhatsApp
       demo, no rows were cropped here: both capture watermarks were removed
       in place with delogo, so the full frame survives. */
    width: 1280,
    height: 576,
    poster: '/videos/regulatory-compliance-poster.webp',
    sources: {
      mp4: '/videos/regulatory-compliance.mp4',
      webm: '/videos/regulatory-compliance.webm',
    },
    description:
      'Demo of the IntelSol AI Regulatory Change Impact Mapper, built for Verilink Financial: automated ingestion of SEC and Federal Register filings, four specialist AI agents plus a supervisor, a human approval dashboard, automated execution and a precedent-learning loop.',
    uploadDate: '2026-09-06',
  },
  {
    id: 'hr-readiness',
    title: 'AI Employee Day-1 Readiness Agent',
    body: 'Checks whether a new hire is actually ready for Day 1, not just whether the onboarding checklist is done. It finds every blocker, routes it to the right owner with an approval where one is needed, verifies the fix, and its Knowledge Gap Detector flags the onboarding documentation new hires keep getting stuck on.',
    tags: ['HR Automation', 'RAG', 'n8n'],
    /* The recording is played as supplied (public/videos/AI-HR-Readiness-Agent.mp4)
       and has no poster yet, so the player previews a frame of the video itself.
       16:9 is assumed; the player letterboxes rather than crops if it differs. */
    width: 1920,
    height: 1080,
    poster: undefined,
    sources: {
      mp4: '/videos/AI-HR-Readiness-Agent.mp4',
    },
    description:
      'Demo of the IntelSol AI Employee Day-1 Readiness Agent: onboarding readiness verification, exception routing with human approval, and the Onboarding Knowledge Gap Detector.',
    uploadDate: '2026-10-12',
  },
] as const;

export const productsCopy = {
  eyebrow: 'Built & shipped',
  heading: 'Four products, built end to end',
} as const;

// ---------------------------------------------------------------------------
// S6b — Clients
//
// ⚠️  READ BEFORE PUBLISHING — see HANDOFF.md §1.4
//
// These are REAL, NAMED companies. Two rules follow from that:
//
//   1. Every `summary` below describes the KIND of work IntelSol does for an
//      operation like theirs, written from the public description of each
//      business. None of it is a quote, and none of it contains a metric,
//      because inventing either would be attributing words and results to a
//      company that never said them.
//   2. Using a company's logo and name as a client reference needs their
//      permission. Confirm each one before this section goes live.
//
// If you obtain a real, approved quote, put it in `quote` with the speaker in
// `attribution` and the panel renders it instead of the summary.
// ---------------------------------------------------------------------------

export const clientsCopy = {
  eyebrow: 'Who we work with',
  heading: 'Systems running in production',
  sub: 'Pick a logo to see what we automated for them. Every engagement starts the same way — find the workflow that costs the most hours, and take it off the team.',
} as const;

export type Client = {
  id: string;
  name: string;
  sector: string;
  /** What we built. Factual, no invented metrics. */
  summary: string;
  tags: readonly string[];
  /** Optional: a real, client-approved quote. Renders instead of `summary`. */
  quote?: string;
  attribution?: string;
};

export const clients: readonly Client[] = [
  {
    id: 'customer-support-leaders',
    name: 'Customer Support Leaders',
    sector: 'Community & media',
    summary:
      'A community built on interviews with support leaders runs on a content pipeline, not a product roadmap. We automated the path from recording to published episode — transcription, show notes, scheduling and member follow-up — so a small team can hold a regular cadence without a producer chasing every step.',
    tags: ['Content pipeline', 'Member onboarding', 'Workflow automation'],
  },
  {
    id: 'nextgen-healthcare',
    name: 'NextGen Healthcare',
    sector: 'Healthcare technology',
    summary:
      'Ambulatory practices carry a heavy intake and scheduling load before a clinician sees anyone. We build the routing layer around it: intake triage, appointment reminders and support requests classified and sent to the right desk, with consent, access and retention rules agreed before a line of code is written.',
    tags: ['Intake triage', 'Appointment automation', 'Data privacy'],
  },
  {
    id: 'leadlaya',
    name: 'LeadLaya',
    sector: 'Business development',
    summary:
      'Bidding and proposal work is repetitive by nature and easy to lose track of. We automated the manual middle — lead capture and enrichment, first-draft proposals from a brief, follow-up sequences and CRM hygiene — so the team spends its time on the conversations rather than the admin around them.',
    tags: ['Lead generation', 'Proposal drafting', 'CRM automation'],
  },
  {
    id: 'finance-house',
    name: 'Finance House',
    sector: 'Financial services · UAE',
    summary:
      'Financial services onboarding is document-heavy and audited. We automate the parts that are genuinely mechanical — document intake and classification, completeness checks, and status updates to the customer — while every decision point that carries risk stays with a named human, with a full trail behind it.',
    tags: ['Document processing', 'Onboarding', 'Human-in-the-loop'],
  },
  {
    id: 'wow-customer-support',
    name: 'Wow Customer Support',
    sector: 'BPO · 24/7 support',
    summary:
      'A BPO lives or dies on how much of the queue resolves without a person. We built the triage layer across email, live chat and social: classify, answer what is genuinely answerable, escalate the rest with context attached, and hold the ISO-aligned quality standards the operation is already audited against.',
    tags: ['Ticket triage', 'Live chat', 'Quality assurance'],
  },
] as const;

// ---------------------------------------------------------------------------
// S7 — Process
// ---------------------------------------------------------------------------

export const processSteps = [
  {
    n: '01',
    title: 'Audit',
    body: 'We map your current workflows, customer interactions, and sales process, and identify where time and money are actually leaking.',
  },
  {
    n: '02',
    title: 'Design',
    body: 'We scope the smallest system that fixes the largest bottleneck, define success metrics, and agree what "working" means before we build.',
  },
  {
    n: '03',
    title: 'Build',
    body: 'Engineering, integrations, evals, and guardrails. Deployed into your real stack, not a sandbox demo.',
  },
  {
    n: '04',
    title: 'Scale',
    body: 'We monitor accuracy and cost, tune against production data, and expand into adjacent workflows once the ROI is proven.',
  },
] as const;

export const processCopy = {
  eyebrow: 'How we work',
  heading: 'Business first, model second',
} as const;

// ---------------------------------------------------------------------------
// S8 — Use cases
// ---------------------------------------------------------------------------

export const useCases = [
  {
    id: 'sales',
    label: 'Sales',
    items: [
      'AI lead generation',
      'Cold calling agents',
      'Lead qualification',
      'Follow-up automation',
      'CRM automation',
    ],
    flow: ['New lead', 'Qualifier agent', 'Book meeting', 'CRM updated'],
  },
  {
    id: 'marketing',
    label: 'Marketing',
    items: ['Creative pipelines', 'Content calendars', 'Campaign reporting'],
    flow: ['Brief', 'Creative agent', 'Schedule', 'Performance report'],
  },
  {
    id: 'operations',
    label: 'Operations',
    items: ['Workflow automation', 'Employee onboarding', 'Cross-platform integrations'],
    flow: ['Trigger event', 'Ops agent', 'Sync systems', 'Task closed'],
  },
  {
    id: 'cx',
    label: 'Customer Experience',
    items: ['24/7 support chatbots', 'Voice assistants', 'Appointment booking'],
    flow: ['Customer message', 'Support agent', 'Resolve or route', 'Ticket closed'],
  },
] as const;

export const useCasesCopy = {
  eyebrow: 'Where it pays off',
  heading: 'Pick a team, see the system',
} as const;

// ---------------------------------------------------------------------------
// S9 — Industries
// ---------------------------------------------------------------------------

export const industries = [
  {
    id: 'startups',
    icon: 'rocket',
    title: 'Startups',
    body: 'Ship the operational headcount you cannot afford to hire yet.',
  },
  {
    id: 'fintech',
    icon: 'shield',
    title: 'Fintech',
    body: 'Onboarding checks, document review, and support that survive an audit.',
  },
  {
    id: 'saas',
    icon: 'layers',
    title: 'B2B SaaS',
    body: 'Trial-to-paid follow-up and in-product support that scale past the CS team.',
  },
  {
    id: 'ecommerce',
    icon: 'cart',
    title: 'E-commerce',
    body: 'Pre-sale questions, order status, and returns handled before a human sees them.',
  },
  {
    id: 'healthcare',
    icon: 'pulse',
    title: 'Healthcare',
    body: 'Scheduling, reminders, and intake triage with clear consent and access rules.',
  },
  {
    id: 'realestate',
    icon: 'building',
    title: 'Real Estate',
    body: 'Enquiry response and viewing bookings answered in seconds, not next morning.',
  },
] as const;

export const industriesCopy = {
  eyebrow: 'Who we build for',
  heading: 'Six industries, one method',
} as const;

// ---------------------------------------------------------------------------
// S10 — Integrations
// ---------------------------------------------------------------------------

export const integrations = [
  'OpenAI',
  'Anthropic Claude',
  'Google Gemini',
  'n8n',
  'Make.com',
  'Zapier',
  'HubSpot',
  'Salesforce',
  'Slack',
  'WhatsApp',
  'Twilio',
  'Google Calendar',
  'Stripe',
  'Notion',
  'Supabase',
  'Airtable',
] as const;

export const integrationsCopy = {
  eyebrow: 'Fits your stack',
  heading: 'Agents that live where your team already works',
} as const;

// ---------------------------------------------------------------------------
// S11 — FAQ
// ---------------------------------------------------------------------------

export const faqs = [
  {
    q: 'What does an engagement typically look like?',
    a: 'We start with a paid or free audit of your workflows, deliver a scoped plan with expected impact, then build in short cycles. Most first systems ship in 3–6 weeks.',
  },
  {
    q: 'Do you work with our existing tools?',
    a: 'Yes. We integrate with your CRM, helpdesk, calendar, and data sources rather than asking you to migrate.',
  },
  {
    q: 'Which models do you use?',
    a: 'Whichever fits the task and budget: OpenAI, Anthropic Claude, or Google Gemini. We benchmark on your data before committing.',
  },
  {
    q: 'How do you handle data privacy?',
    a: 'Your data stays in your infrastructure wherever possible. We scope retention, access, and logging before a single line of code is written.',
  },
  {
    q: 'Can you build voice agents for non-English markets?',
    a: 'Yes. We deploy multilingual voice and chat agents, including regional accents and mixed-language conversations.',
  },
  {
    q: "What if AI isn't the right answer?",
    a: "We'll say so. Some bottlenecks are process or data problems, and we'd rather fix the workflow than sell you an agent that papers over it.",
  },
] as const;

export const faqCopy = {
  eyebrow: 'Before you ask',
  heading: 'Common questions',
} as const;

// ---------------------------------------------------------------------------
// S11b — About & team
//
// Bios describe each person's role at IntelSol only. Add credentials, prior
// companies or LinkedIn URLs here once they are confirmed — the component
// renders a LinkedIn link automatically when `linkedin` is set.
// ---------------------------------------------------------------------------

export const aboutCopy = {
  eyebrow: 'About IntelSol',
  heading: 'Built by engineers who ship',
  sub: 'IntelSol AI is a small, senior team building AI automation for startups, fintech and B2B SaaS. You work directly with the people who design and build your system — no account managers in between.',
  principles: [
    {
      title: 'Outcomes over demos',
      body: 'Every build is scoped against a business number — hours saved, leads qualified, tickets resolved — and measured after launch.',
    },
    {
      title: 'Your stack, not ours',
      body: 'We automate around the CRM, inbox and tools your team already uses instead of asking you to migrate.',
    },
    {
      title: 'Honest about fit',
      body: "If a workflow doesn't need AI, we'll tell you — and fix the process instead.",
    },
  ],
  teamHeading: 'Leadership',
} as const;

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin?: string;
};

export const team: readonly TeamMember[] = [
  {
    name: 'Abbas Khan',
    role: 'Founder',
    bio: 'Sets the direction for IntelSol and works with every client from the first audit through launch, keeping each build tied to the outcome it was scoped for.',
    photo: '/images/team/abbas-khan.jpg',
  },
  {
    name: 'Shahzaib Ghafoor',
    role: 'CTO',
    bio: 'Leads engineering and architecture — the agents, integrations and infrastructure behind every system IntelSol ships.',
    photo: '/images/team/shahzaib-ghafoor.jpg',
  },
];

// ---------------------------------------------------------------------------
// S12 — Contact
// ---------------------------------------------------------------------------

export const contact = {
  eyebrow: 'Start here',
  heading: "Let's find the bottleneck worth automating",
  sub: "Tell us what your team is doing manually. We'll map one workflow, estimate the impact, and tell you honestly whether it's worth building.",
  formTitle: 'Tell us what to look at',
  privacyNote: "We'll only use this to reply. No lists, no sharing.",
  privacyLink: { label: 'Privacy Policy', href: '/privacy-policy' },
  successTitle: 'Thanks — we’ve got it.',
  successBody: "You'll hear back within one business day.",
} as const;

/** Select options — shared by the form UI and the Zod schema. */
export const serviceOptions = [
  'Agentic AI & Multi-Agent Systems',
  'Voice AI Agents',
  'AI Chatbots & Customer Support',
  'Workflow & Process Automation',
  'CRM, Sales & Marketing Automation',
  'RAG & LLM Integrations',
  'Custom Development',
  'Not sure yet',
] as const;

/*
  These strings are the validation rule, not just the labels: contactSchema
  builds a Zod enum straight from this array, so an option that is not listed
  here is rejected server-side. Editing this list is all that is needed to
  change the dropdown — there is no second place to keep in sync.
*/
export const budgetOptions = [
  'Under $500',
  '$500–$1k',
  '$1k–$2k',
  '$2k–$5k',
  '$5k+',
  'Not sure yet',
] as const;

// ---------------------------------------------------------------------------
// S13 — Footer
// ---------------------------------------------------------------------------

export const footer = {
  description:
    'AI automation and software engineering that turns AI into measurable business results.',
  serviceLinks: [
    'Agentic AI',
    'Voice AI Agents',
    'AI Chatbots',
    'Workflow Automation',
    'CRM & Sales Automation',
    'RAG & LLM Integrations',
  ],
  copyright: `© ${new Date().getFullYear()} IntelSol AI`,
  /*
    Rendered in the footer's bottom row, and hidden while empty. Add Terms
    here once that page exists — a link that goes nowhere is worse than none.
  */
  legal: [{ label: 'Privacy Policy', href: '/privacy-policy' }] as {
    label: string;
    href: string;
  }[],
} as const;
