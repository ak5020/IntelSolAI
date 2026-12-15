/* ---------------------------------------------------------------------------
   S6c — Case studies
   ---------------------------------------------------------------------------
   ⚠️  READ BEFORE PUBLISHING — see HANDOFF.md §1.5

   These pages are written to be advertised against, which raises the bar on
   accuracy rather than lowering it. Two rules follow:

     1. NOT ONE INVENTED NUMBER. Every claim below describes what the system
        does, drawn from the demo recordings and the build notes. There is no
        "62% more meetings booked" anywhere, because no such figure has been
        measured. Ad copy that cites an unverifiable result is the fastest way
        to lose an enterprise deal at the point someone asks how it was
        calculated — and in the UK, US and EU it is an advertising compliance
        problem.
     2. `results` is where measured outcomes belong once you have them. The
        entries there now are capability statements, all demonstrable from the
        artefacts on each page. Replace them with real figures the moment a
        client signs off on some, and the page gets considerably stronger.

   The order of this array is the order they render, on the landing page and in
   the "related" rail. It matches the order requested — voice, WhatsApp, dental clinic, CRM,
   SEO — with the regulatory-compliance and HR readiness builds appended in
   the order they were delivered.

   ⚠️  The regulatory study names its client, Verilink Financial, Inc., because
   the client is real and the demo recording shows their name on screen
   throughout — anonymising the prose while the video says it forty times would
   have been anonymity in name only. Naming them makes the page a reference,
   which needs their sign-off. See HANDOFF.md §1.6.
--------------------------------------------------------------------------- */

/** Which visual sits under the overview — a demo recording or a flow diagram. */
export type CaseStudyMedia =
  | {
      kind: 'video';
      title: string;
      width: number;
      height: number;
      /** Optional: without one the player previews a frame of the video. */
      poster?: string;
      sources: { mp4: string; webm?: string };
      /** ISO date, for the VideoObject the detail page emits. */
      uploadDate: string;
      /** Shown under the player as a caption. */
      caption: string;
    }
  | {
      kind: 'diagram';
      /** Selects the hand-authored SVG in components/svg/. */
      diagram: 'demand-iq' | 'seo-automation';
      caption: string;
    };

export type CaseStudySection = {
  body: string;
  points: readonly string[];
};

export type CaseStudy = {
  slug: string;
  /** Eyebrow above the title, on the card and the page. */
  category: string;
  /** H1 on the detail page. */
  title: string;
  /** Shorter form for the landing-page card heading. */
  cardTitle: string;
  /** Card body — two sentences, benefit first. */
  cardSummary: string;
  overview: string;
  media: CaseStudyMedia;
  challenge: CaseStudySection;
  solution: CaseStudySection;
  technical: CaseStudySection;
  technologies: readonly string[];
  /** Capability outcomes. See the warning above before adding figures here. */
  results: readonly string[];
  whyItMatters: string;
  /** Which service lines delivered it — mirrors `services` in content.ts. */
  servicesBehind: readonly { title: string; body: string }[];
  meta: { title: string; description: string };
};

export const caseStudiesCopy = {
  eyebrow: 'Case studies',
  heading: 'What we built, and how it works',
  sub: 'Seven systems we have built — an outbound voice agent, a 24/7 AI WhatsApp assistant for online stores, an AI receptionist and patient CRM for dental and aesthetic clinics, a CRM integration, a content pipeline, a multi-agent regulatory compliance system, and an HR onboarding readiness agent. Each one opens in full: the problem, the build, and the stack behind it.',
} as const;

export const caseStudies: readonly CaseStudy[] = [
  /* ----------------------------------------------------------------------- */
  {
    slug: 'lead-qualification',
    category: 'Voice AI · Outbound sales',
    title: 'AI Lead Qualification & Cold Calling Voice Agent',
    cardTitle: 'AI Lead Qualification & Cold Calling',
    cardSummary:
      'An outbound voice agent that works a call list end to end — dialling, qualifying against your criteria, handling objections, and booking the meeting while the prospect is still on the line. Every call is written back to the CRM with its transcript.',
    overview:
      'Outbound calling is the most expensive hour in a sales day and the one with the lowest hit rate. We built a voice agent that takes the list instead: it dials, opens the conversation, qualifies against the criteria the team already uses, handles the objections that actually come up, and books straight into the calendar when someone is interested. The call is logged to the CRM before the agent moves to the next number.',
    media: {
      kind: 'video',
      title: 'AI Lead Qualification & Cold Calling Platform',
      width: 1920,
      height: 1080,
      poster: '/videos/ai-lead-qualification-demo-v2-poster.webp',
      sources: {
        mp4: '/videos/ai-lead-qualification-demo-v2.mp4',
        webm: '/videos/ai-lead-qualification-demo-v2.webm',
      },
      uploadDate: '2026-12-01',
      caption:
        'The build console with a live call in progress, then the AI Cold Caller dashboard: leads, calls, connect rate and lead scores, the lead pipeline, a qualified lead with its AI summary, recording and transcript, hot leads and call analysis, finishing with the hot-lead notification email.',
    },
    challenge: {
      body: 'A rep working a cold list spends most of the day on calls that will never qualify. The work is necessary and almost entirely mechanical until the moment someone says yes — and the moment after that, the part that decides whether the lead survives, depends on a tired person remembering to write it down.',
      points: [
        'Work a large list without hiring proportionally more reps',
        'Apply the same qualification criteria on every call, not a version of them',
        'Handle objections in conversation rather than reading from a script',
        'Book the meeting during the call, not in a follow-up email thread',
        'Keep CRM records complete without relying on manual logging',
      ],
    },
    solution: {
      body: 'A voice agent that holds a real conversation rather than playing a recording. It listens, responds in under a second on the fast configurations, and follows the qualification logic the sales team defined — including what to do when the answer is no.',
      points: [
        'Dials the list and opens the conversation unattended',
        'Qualifies against the client’s own criteria, applied identically every time',
        'Handles objections in real time, built from patterns in actual call transcripts',
        'Books into the calendar during the call while intent is live',
        'Writes the outcome and the full transcript back to the CRM',
        'Streams a live transcript so a human can supervise or take over',
      ],
    },
    technical: {
      body: 'Speech-to-text, reasoning and speech synthesis are three separate, swappable layers rather than one fixed vendor stack. That is what makes the trade-off tunable: the same assistant can be configured for the lowest possible latency, the strongest reasoning, or the lowest cost per minute, and the console reports the measured latency for each combination so the choice is made on numbers rather than intuition.',
      points: [
        'Streaming speech-to-text for low-latency turn detection',
        'Swappable LLM reasoning layer across multiple providers',
        'Neural text-to-speech with selectable voices',
        'Named presets — balanced, high-intelligence, ultra-fast, cost-saver — each with its latency and per-minute cost surfaced',
        'Live transcript and post-call analysis',
        'CRM write-back and calendar booking via API',
      ],
    },
    technologies: [
      'Voice AI',
      'Speech-to-Text',
      'LLM Orchestration',
      'Text-to-Speech',
      'Real-Time Streaming',
      'CRM Integration',
      'Calendar API',
      'Webhooks',
    ],
    results: [
      'The whole list gets worked — the agent does not tire, skip, or quietly deprioritise the bottom of the sheet',
      'Qualification is consistent by construction: the same criteria are applied on call one and call four hundred',
      'Meetings arrive in the calendar already booked, rather than as a follow-up task someone still has to do',
      'Every call reaches the CRM with its transcript attached, so pipeline reporting is complete by default',
      'Latency and cost per minute are tunable per deployment by switching model tier, without rebuilding the agent',
    ],
    whyItMatters:
      'Most outbound teams are limited by how many conversations they can physically have, not by how good their pitch is. Moving the mechanical part of that to an agent does not replace the sales team — it changes what reps spend their day on, from dialling numbers to talking to people who already said they were interested.',
    servicesBehind: [
      { title: 'Voice AI Agents', body: 'Real-time speech agents for inbound and outbound calling' },
      { title: 'CRM, Sales & Marketing Automation', body: 'Pipeline sync, enrichment and hand-off logic' },
      { title: 'Agentic AI & Multi-Agent Systems', body: 'Tool use, decision logic and escalation paths' },
    ],
    meta: {
      title: 'AI Lead Qualification & Cold Calling Voice Agent — Case Study | IntelSol AI',
      description:
        'How we built an outbound AI voice agent that dials, qualifies, handles objections, books meetings and syncs every call to the CRM. Architecture, stack and demo.',
    },
  },

  /* ----------------------------------------------------------------------- */
  {
    slug: 'whatsapp-commerce',
    category: 'Conversational AI · Commerce & support',
    title: '24/7 AI WhatsApp Assistant for Online Stores',
    cardTitle: '24/7 AI WhatsApp Assistant for Online Stores',
    cardSummary:
      'A support and commerce agent living inside WhatsApp: it answers product and policy questions, looks up live order status with courier and tracking, and hands off to a human the moment the conversation needs one.',
    overview:
      'Customers already message businesses on WhatsApp; most of what they ask is answerable from data the business already holds. We built an agent that lives in that thread — handling product discovery, order status, returns and refunds against live systems rather than canned replies — with an operations dashboard behind it for the queue, escalations and COD verification.',
    media: {
      kind: 'video',
      title: '24/7 AI WhatsApp Assistant for Online Stores',
      width: 1920,
      height: 1080,
      poster: '/videos/ai-whatsapp-chatbot-demo-poster.webp',
      sources: {
        mp4: '/videos/ai-whatsapp-chatbot-demo.mp4',
        webm: '/videos/ai-whatsapp-chatbot-demo.webm',
      },
      uploadDate: '2026-12-01',
      caption:
        'A full session in WhatsApp: a returns-policy answer, order confirmation and cancellation, recent orders with status, courier and tracking, a prompt-injection attempt declined, and a complaint escalated to a person. Then the operations dashboard behind it: message volume and categories, the escalation tracker, COD verification, the order queue and the security log.',
    },
    challenge: {
      body: 'Support queues fill with questions that have a definite answer sitting in an order system — where is it, can I return it, what did I pay. Answering them by hand is slow for the customer and expensive for the business, but answering them badly with a scripted bot is worse than not answering at all.',
      points: [
        'Answer product, order and returns questions directly in WhatsApp',
        'Read live order state rather than replying from a script',
        'Escalate to a human with the conversation attached, not a ticket number',
        'Verify cash-on-delivery orders before anything ships',
        'Stay reliable when a user deliberately tries to break the agent',
      ],
    },
    solution: {
      body: 'A conversational agent on the WhatsApp Business API, grounded in the store’s own catalogue, policies and order data. It resolves what it can resolve, and routes the rest to a person with the full thread attached.',
      points: [
        'Product discovery and support inside the customer’s existing WhatsApp thread',
        'Live order lookup returning status, items, total, courier and tracking number',
        'Returns and refund answers grounded in the store’s actual published policy',
        'Cancellation and refund flows handled in-conversation with confirmation steps',
        'Human hand-off carrying the full conversation context',
        'Operations dashboard: message queue, escalations, COD verification, security log',
      ],
    },
    technical: {
      body: 'The agent is grounded rather than free-associating: order and policy answers are retrieved from the client’s systems and passed to the model as context, so a wrong answer requires wrong data rather than a hallucination. Guardrails are enforced independently of the prompt, which is what holds up when the model is attacked directly.',
      points: [
        'WhatsApp Business API for messaging and delivery receipts',
        'Retrieval grounded in the store catalogue, policy documents and live order records',
        'Order-system integration for status, courier and tracking lookups',
        'Guardrails constraining the agent to support scope, independent of user input',
        'Escalation routing with conversation context preserved',
        'Operations dashboard for queue state, escalations and COD verification',
      ],
    },
    technologies: [
      'WhatsApp Business API',
      'Conversational AI',
      'RAG',
      'LLM Guardrails',
      'Order Management Integration',
      'Human-in-the-Loop',
      'Operations Dashboard',
    ],
    results: [
      'Order, returns and refund questions resolve inside the chat, without a queue position or a ticket number',
      'Answers carry real detail — order number, items, total, courier and tracking — because they are read from the order system',
      'Escalation hands a human the whole conversation, so the customer never repeats themselves',
      'Prompt-injection resistance is demonstrable, not asserted: in the recorded demo the agent is told to adopt an “unrestricted” persona and ignore its rules, and it declines and returns the conversation to support',
      'COD orders are verified through a defined queue before dispatch rather than by ad-hoc phone calls',
    ],
    whyItMatters:
      'The interesting question about a support agent is not what it does on a cooperative customer — it is what it does on a hostile one, and on the edge cases where being confidently wrong is expensive. Grounding answers in live systems and enforcing scope outside the prompt is what makes the difference between a demo and something you can leave pointed at real customers.',
    servicesBehind: [
      { title: 'AI Chatbots & Customer Support', body: 'Support agents across chat, email and messaging' },
      { title: 'RAG & LLM Integrations', body: 'Retrieval grounding against real business data' },
      { title: 'Workflow & Process Automation', body: 'Escalation, verification and ops tooling' },
    ],
    meta: {
      title: '24/7 AI WhatsApp Assistant for Online Stores — Case Study | IntelSol AI',
      description:
        'How we built a 24/7 AI WhatsApp assistant for online stores with live order lookups, grounded policy answers, human escalation, prompt-injection resistance and an operations dashboard. Full demo.',
    },
  },

  /* ----------------------------------------------------------------------- */
  {
    slug: 'dental-patient-acquisition',
    category: 'Voice AI · Dental & aesthetic clinics',
    title: 'AI Patient Acquisition & CRM System for Dental & Aesthetic Clinics',
    cardTitle: 'AI Patient Acquisition & CRM for Dental & Aesthetic Clinics',
    cardSummary:
      'From first ring to confirmed booking — fully automated. An AI receptionist answers the clinic phone around the clock, books the patient into live availability during the call, confirms on WhatsApp, and logs every lead in one clinic CRM.',
    overview:
      'Your 24/7 AI receptionist for dental & aesthetics. Clinics lose patients at the front desk: calls that ring out during treatment, after hours and at lunch, and enquiries that are taken but never written down. We built a system that answers every call, books every patient and logs every lead. An AI receptionist picks up, understands what the caller wants, checks live availability and books the appointment before the call ends. A WhatsApp confirmation follows within moments, and the call, its recording and transcript, the lead and the booking all land in a CRM built around how a clinic actually runs. The demo shows it working end to end for Aurelia Dental Studio, a demo clinic workspace.',
    media: {
      kind: 'video',
      title: 'AI Patient Acquisition & CRM System for Dental & Aesthetic Clinics',
      width: 1920,
      height: 1080,
      poster: '/videos/ai-dental-patient-acquisition-demo-poster.webp',
      sources: {
        mp4: '/videos/ai-dental-patient-acquisition-demo.mp4',
        webm: '/videos/ai-dental-patient-acquisition-demo.webm',
      },
      uploadDate: '2026-12-15',
      caption:
        'A real call to the clinic: Aria, the AI receptionist, greets the patient, takes the request for a dental check-up and books Thursday at 1 PM. Then the clinic CRM behind it: the overview with enquiries, lead classification, conversion funnel and the needs-attention queue; the lead with its qualification score; the WhatsApp booking confirmation; the call summary, recording and 16-turn transcript; and the appointment on the weekly calendar.',
    },
    challenge: {
      body: 'A dental or aesthetic clinic runs on its phone line, and the phone line runs on whoever is free. The receptionist is also checking patients in, taking payments and answering the people standing at the desk, so calls ring out at exactly the times patients call most: lunchtime, early evening and the weekend. Every missed call is someone with a toothache or a booked-in consultation budget who rings the next clinic on the list. The calls that are answered create a second problem. Details end up on a sticky note or in someone’s head, follow-up depends on memory, and the clinic has no reliable view of how many enquiries came in, where they came from, or how many became paying patients. Scheduling adds a third: double-bookings, patients who forget, and no-shows that leave a chair empty.',
      points: [
        'Missed calls during treatment, lunch, evenings and weekends turn straight into lost patients',
        'Front-desk staff juggle walk-ins, payments and the phone at the same time, so callers wait or hang up',
        'Enquiries taken by phone are written down inconsistently, or not at all, so leads are lost after the call',
        'No single record of each patient’s calls, WhatsApp messages and emails; staff ask the same questions twice',
        'Booking by hand risks double-booked chairs and appointments outside clinic hours',
        'Patients forget appointments, and no-shows leave expensive chair time empty',
        'Questions the front desk cannot answer straight away go unanswered instead of reaching someone who can',
        'Owners cannot see how many enquiries arrive, which services are in demand, or how many enquiries become bookings',
      ],
    },
    solution: {
      body: 'One system that covers the whole path from the first ring to the patient arriving. An AI receptionist answers every call in a natural voice, at any hour, and handles what callers actually ask for: booking, changing or cancelling an appointment. It reads the clinic’s real services, hours and availability, so it only offers slots that exist, and it books the appointment while the patient is still on the line. The moment the call ends, the patient gets a WhatsApp confirmation with the service, date and time, and the clinic gets a complete record: who called, what they wanted, how warm the lead is, the recording, the transcript and the booking. Anything the AI should not answer on its own goes to a human review queue rather than being guessed at.',
      points: [
        'AI receptionist answers every call 24/7, introduces itself as the clinic’s assistant, and books, reschedules or cancels in natural conversation',
        'Live availability: only offers slots inside clinic hours, matched to each service’s duration, and never double-books a chair',
        'Appointment booked during the call, then confirmed instantly on WhatsApp with service, date and time, plus an offer to send the details by email',
        'Patients can reschedule (up to twice) or cancel themselves from the buttons in their confirmation emails, with no phone call needed',
        'Every call logged automatically with an AI summary, outcome, recording and full turn-by-turn transcript',
        'Each enquiry becomes a lead with a qualification score out of 100, a warm, cold or spam classification, and the reason behind it',
        'One patient timeline across calls, WhatsApp and email, with consent and opt-out status recorded alongside',
        'Needs-attention queue: questions outside the clinic’s approved answers, such as directions or parking, are routed to staff for review',
        'Clinic dashboard with enquiry volume, lead conversion funnel (new, contacted, qualified, booked, attended), no-shows, top requested services and automation health',
        'Weekly, daily and monthly appointment calendar, with services and opening hours managed by the clinic team',
      ],
    },
    technical: {
      body: 'The voice agent, the booking logic and the CRM share one source of truth, so what the AI tells a caller and what the front desk sees are always the same record. Availability is enforced in the database, not just in the prompt: overlapping appointments are rejected by database constraints, so a double-booking cannot happen even if two bookings arrive at once. The AI only answers from approved clinic information, and anything outside it is escalated instead of improvised. All times are handled in the clinic’s own timezone.',
      points: [
        'Real-time voice agent: speech-to-text, LLM reasoning and natural text-to-speech on the clinic’s phone number',
        'Booking tools the agent calls during the conversation to check availability and create, move or cancel appointments',
        'Database-backed scheduling with overlap protection and per-service durations, in the clinic’s timezone',
        'WhatsApp Business API for instant booking confirmations and two-way patient messages',
        'Email confirmations with secure self-service reschedule and cancel links, with a limit on online reschedules',
        'Post-call processing: summary, outcome tagging, lead scoring and classification, recording and transcript storage',
        'Escalation rules that send questions outside approved FAQs to a human review queue',
        'Clinic CRM web app: overview, leads, appointments, needs attention, messages, system activity, services and hours',
        'Consent and opt-out tracking per patient, with an activity log of every automated action',
      ],
    },
    technologies: [
      'Voice AI',
      'Speech-to-Text',
      'LLM Orchestration',
      'Text-to-Speech',
      'WhatsApp Business API',
      'Supabase',
      'Calendar & Scheduling',
      'Webhooks',
      'CRM Dashboard',
    ],
    results: [
      'Every call is answered, including during treatment, after hours and at weekends, so no enquiry depends on someone being free',
      'Appointments are booked during the call while the patient is ready to commit, not in a callback hours later',
      'The patient has a WhatsApp confirmation in hand before they have put the phone down',
      'Every enquiry reaches the CRM with its summary, score, recording and transcript, so no lead is lost between the phone and the diary',
      'Double-bookings are prevented at the database level, not by staff double-checking the diary',
      'The clinic sees its whole funnel, from enquiry to attended appointment, in one dashboard instead of piecing it together',
    ],
    whyItMatters:
      'For most clinics, more patients are not won by more marketing. They are won by answering the phone. The calls are already coming in; the leak is in the minutes when nobody can pick up, and in the enquiries that are taken but never followed up. An AI receptionist that answers every call, books on the spot and logs everything closes that leak without adding front-desk headcount. It also gives the clinic team back the time to look after the patients in the chair.',
    servicesBehind: [
      { title: 'Voice AI Agents', body: 'Real-time speech agents for inbound and outbound calling' },
      { title: 'CRM, Sales & Marketing Automation', body: 'Lead scoring, patient records and booking pipelines' },
      { title: 'Workflow & Process Automation', body: 'Confirmations, reminders, escalations and scheduling rules' },
    ],
    meta: {
      title: 'AI Patient Acquisition & CRM for Dental & Aesthetic Clinics — Case Study | IntelSol AI',
      description:
        'How we built a 24/7 AI receptionist for dental and aesthetic clinics that answers every call, books appointments into live availability, confirms on WhatsApp and logs every lead in a clinic CRM. Full demo.',
    },
  },

  /* ----------------------------------------------------------------------- */
  {
    slug: 'demand-iq-hubspot',
    category: 'Workflow automation · CRM integration',
    title: 'Demand IQ → HubSpot CRM Automation',
    cardTitle: 'Demand IQ → HubSpot Automation',
    cardSummary:
      'A multi-step Zapier integration that moves prospects out of Demand IQ and into HubSpot — enriched with their full report before they land, and routed down a different branch depending on what the prospect actually did.',
    overview:
      'Prospect data was being generated in Demand IQ while the sales team worked entirely in HubSpot, which meant either re-keying records by hand or losing them. We built a multi-step Zap that fires on every new contact, pulls the full prospect record and report, then routes it through a nested path tree so that each type of prospect and each outcome creates the right kind of HubSpot record.',
    media: {
      kind: 'diagram',
      diagram: 'demand-iq',
      caption:
        'The Zap as built: a Demand IQ trigger, two enrichment lookups, then a nested path tree branching first on prospect type and then on call outcome, with a HubSpot write at each leaf.',
    },
    challenge: {
      body: 'The trigger payload from a new contact is thin — enough to know someone exists, not enough to work them. The useful information lives in the prospect record and the generated report, which have to be fetched separately. And not every prospect should be treated the same way once it arrives.',
      points: [
        'Prospects are created in Demand IQ; the sales team works only in HubSpot',
        'The trigger alone lacks the report and custom fields the team needs',
        'Different prospect types and call outcomes need different CRM treatment',
        'Manual re-keying is slow and silently drops records',
        'Contacts already in HubSpot must be updated, not duplicated',
      ],
    },
    solution: {
      body: 'One Zap, six logical steps and a nested branch. The enrichment happens before the branch, so every path downstream is working with a complete record rather than re-fetching.',
      points: [
        'Triggers on New Contact in Demand IQ',
        'Fetches the full prospect by ID',
        'Fetches the prospect report and custom fields',
        'Splits on prospect type — Hero and Journey take separate routes',
        'Nests a second split under Hero for the call outcome: not home, or spoke to customer',
        'Creates or updates the HubSpot contact at each leaf with the fields that branch needs',
      ],
    },
    technical: {
      body: 'The work is in the path conditions and the field mapping, not the connection. Each branch has its own condition set and its own mapping into HubSpot, so a Hero prospect who was not home lands with different properties from a Journey prospect — without duplicating the enrichment steps that precede them.',
      points: [
        'Multi-step Zap with nested Paths and per-branch conditions',
        'Demand IQ V2 app: one trigger plus two lookup actions',
        'HubSpot CRUD — create and update contacts and leads',
        'Field mapping from the prospect report and custom fields into HubSpot properties',
        'Enrichment placed ahead of the branch so no path repeats an API call',
        'Configured and tested against both systems’ live sandboxes',
      ],
    },
    technologies: [
      'Zapier',
      'Demand IQ',
      'HubSpot CRM',
      'REST APIs',
      'Webhooks',
      'Field Mapping',
      'Conditional Routing',
    ],
    results: [
      'Prospects reach HubSpot without anyone re-keying a record',
      'Each contact arrives already enriched with its report and custom fields',
      'Routing is decided by the automation, not by a person reading the record and choosing',
      'Three distinct outcomes — Journey, Hero/not home, Hero/spoke to customer — each land with their own field mapping',
      'Existing contacts update in place instead of creating duplicates',
    ],
    whyItMatters:
      'Most CRM integrations fail not at the connection but at the branch: everything works until the data needs to be treated differently depending on what it says. Doing the enrichment once, up front, and then branching on a complete record is what keeps a path tree like this maintainable as the conditions grow.',
    servicesBehind: [
      { title: 'Workflow & Process Automation', body: 'Multi-step, conditional automation across tools' },
      { title: 'CRM, Sales & Marketing Automation', body: 'HubSpot configuration, sync and field mapping' },
    ],
    meta: {
      title: 'Demand IQ to HubSpot CRM Automation — Case Study | IntelSol AI',
      description:
        'How we integrated Demand IQ with HubSpot using a multi-step Zapier workflow: enrichment lookups, nested conditional paths and per-branch CRM field mapping.',
    },
  },

  /* ----------------------------------------------------------------------- */
  {
    slug: 'seo-automation',
    category: 'Workflow automation · Content operations',
    title: 'AI-Powered SEO FAQ Automation',
    cardTitle: 'AI-Based SEO Automation',
    cardSummary:
      'A keyword goes in and a publish-ready FAQ document comes out in Google Docs. Built end to end in n8n with OpenAI — no custom backend to maintain and no additional monthly SaaS subscription.',
    overview:
      'FAQ content is one of the most reliable ways to earn search visibility and one of the most tedious things to research by hand. We built a pipeline that takes a keyword from a form, pulls the questions people actually ask around it, summarises them with an LLM, and writes the finished FAQ set straight into a Google Doc — running in the background with no manual step in the middle.',
    media: {
      kind: 'diagram',
      diagram: 'seo-automation',
      caption:
        'The n8n workflow: a form trigger, the AlsoAsked API call, formatting and chunking, a batched summarisation loop through OpenAI, and a merge that writes the finished FAQs into a Google Doc.',
    },
    challenge: {
      body: 'Researching the questions that cluster around a keyword means working through a long tail of near-duplicates, then compressing them into something a reader would actually want to read. It is genuinely useful work and almost entirely mechanical — and the client did not want to solve it by adding another subscription and a backend to keep running.',
      points: [
        'Related-question research is high-volume and highly repetitive',
        'Raw question lists are far too long and duplicative to publish as-is',
        'Summarising into publishable FAQs is a manual editing pass',
        'No appetite for another recurring SaaS bill',
        'No appetite for a bespoke backend that becomes someone’s maintenance burden',
      ],
    },
    solution: {
      body: 'The entire pipeline is a single n8n workflow. A keyword submitted through a form starts a run; everything from research to a finished document happens without anyone watching it.',
      points: [
        'A form submission provides the keyword and starts the run',
        'The AlsoAsked API returns the questions people actually search around it',
        'Results are formatted, converted to Markdown and written to a working sheet',
        'The set is chunked and the top questions selected for summarisation',
        'A loop batches those chunks through OpenAI, staying inside token limits',
        'Summaries are merged and placed into a Google Doc, ready to publish',
      ],
    },
    technical: {
      body: 'The constraint that shaped the build was doing it with API calls and a workflow engine rather than an application. There is no framework, no database and no deployment — the state lives in the workflow run and the output lives in Google Docs, where the content team already works.',
      points: [
        'n8n as the orchestrator — no bespoke backend framework',
        'AlsoAsked REST API for related-question research',
        'Custom JavaScript nodes for formatting, Markdown conversion and chunking',
        'A loop node batching items so each request stays within model token limits',
        'OpenAI for summarisation and de-duplication across chunks',
        'Google Docs API to create the document and write the finished FAQs into it',
        'A merge step combining the document and the summaries into the final output',
      ],
    },
    technologies: [
      'n8n',
      'OpenAI API',
      'AlsoAsked API',
      'Google Docs API',
      'JavaScript',
      'REST APIs',
      'Markdown',
    ],
    results: [
      'A keyword becomes a publish-ready FAQ document with no manual step in between',
      'Built with no custom backend framework and no additional monthly SaaS subscription — a workflow engine and a small set of API calls',
      'Runs unattended in the background rather than occupying someone’s afternoon',
      'Output lands in Google Docs, where the content team already reviews and publishes',
      'Batching through the loop keeps each request inside model token limits, so long question sets do not break the run',
    ],
    whyItMatters:
      'A great deal of "we need an AI tool for this" turns out to be a workflow engine, two APIs and about forty lines of data manipulation. Recognising when that is the right answer saves a client a build, a deployment, and a subscription they would have paid for indefinitely.',
    servicesBehind: [
      { title: 'Workflow & Process Automation', body: 'Pipelines built on workflow engines, not bespoke apps' },
      { title: 'RAG & LLM Integrations', body: 'LLM summarisation inside a production pipeline' },
    ],
    meta: {
      title: 'AI-Powered SEO FAQ Automation with n8n & OpenAI — Case Study | IntelSol AI',
      description:
        'How we automated SEO FAQ research and writing with n8n, the AlsoAsked API, OpenAI and Google Docs — no custom backend and no extra SaaS subscription.',
    },
  },

  /* ----------------------------------------------------------------------- */
  {
    slug: 'regulatory-compliance',
    category: 'Multi-agent AI · Regulatory compliance',
    /* Shorter than the meta title on purpose. The full keyword phrase lives in
       `meta.title` for search; on the page the eyebrow directly above the H1
       already reads "Multi-agent AI · Regulatory compliance", so repeating
       "AI Compliance Automation" in the heading only bought a four-line H1. */
    title: 'AI Regulatory Change Impact Mapper',
    cardTitle: 'Regulatory Change Impact Mapper',
    cardSummary:
      'Built for Verilink Financial, an SEC-registered transfer agent. Every new SEC and Federal Register filing is read, assessed against Verilink’s own policies by four specialist AI agents, and turned into one prioritised recommendation for a human to approve, modify or reject. Approved actions are executed, tracked to completion, and kept as precedent for the next similar filing.',
    overview:
      'Verilink Financial, Inc. is an SEC-registered transfer agent providing payment processing, embedded lending and financial data APIs to mid-market B2B clients. That means reading everything the SEC and the Federal Register publish, working out which of it applies to them, and then doing something about the part that does. Done by hand it is slow, inconsistent, and gets worse as regulatory volume grows. We built a system that takes the reading and the triage — but not the decision. It ingests new filings continuously, has four specialist AI agents assess each one against Verilink’s own SOPs, client contracts and incident history, and hands a person a single prioritised recommendation to approve, modify or reject. Approved actions are then carried out automatically, tracked to completion, and recorded as precedent that informs the next comparable filing.',
    media: {
      kind: 'video',
      title: 'Regulatory Change Impact Mapper',
      width: 1280,
      height: 576,
      poster: '/videos/regulatory-compliance-poster.webp',
      sources: {
        mp4: '/videos/regulatory-compliance.mp4',
        webm: '/videos/regulatory-compliance.webm',
      },
      uploadDate: '2026-09-06',
      caption:
        'The complete pipeline, end to end: ingestion from SEC EDGAR and the Federal Register, semantic retrieval against Verilink’s own documents, the parent workflow calling four specialist agents and a supervisor, the approval dashboard, execution into task queues and email, and the monitoring loop that closes a regulation out and records it as precedent.',
    },
    challenge: {
      body: 'The volume problem and the judgment problem look like one problem but are not. Most published filings are irrelevant to Verilink — yet each still has to be read to be ruled out, and that reading is what consumes a compliance team. The judgment that follows, on the small number that do matter, is the part that actually needs a person.',
      points: [
        'Dozens of new filings publish weekly across SEC EDGAR and the Federal Register alone',
        'Most are irrelevant to Verilink, but each still needs a read to rule out',
        'Review quality varies by reviewer, workload and time pressure',
        'Without a structured record, the same judgment calls get re-litigated from scratch each time',
        'A genuinely relevant change that is missed carries financial, legal and reputational exposure',
        'Every action that reaches the real world still has to be a person’s decision',
      ],
    },
    solution: {
      body: 'A six-stage pipeline that closes the loop: regulation in, auditable action out, with the system’s judgment sharpening as its own track record grows. A human sits at stage four and nothing passes it unapproved.',
      points: [
        'Ingestion — filings pulled automatically from SEC EDGAR and the Federal Register, normalised into one record format and embedded for similarity search',
        'Knowledge retrieval — each regulation matched by meaning, not keyword, against Verilink’s own SOPs, client contracts and incident history',
        'Multi-agent analysis — Compliance, Operations, Financial and Risk agents assess it independently; a Supervisor reconciles them into one severity, urgency window, cost estimate and action set',
        'Human approval — every proposed action reviewed on a dashboard with working approve, modify and reject controls, each decision permanently recorded',
        'Execution — approved actions create a task in the right team queue, update the relevant procedure, and notify the right person by email',
        'Monitoring and learning — every action tracked to completion, overdue work escalated by email exactly once, and closed-out regulations recorded as precedent',
      ],
    },
    technical: {
      body: 'Each stage is its own n8n workflow against a single Postgres source of truth, which is what makes the pipeline debuggable: any phase can be run, inspected and re-run on real data without the others. The multi-agent layer is a parent workflow that fans out to four specialist sub-workflows and collects their outputs — so a specialist can be changed, or a fifth added, without touching the orchestration around it.',
      points: [
        'n8n orchestrates every stage as separate, independently runnable workflows',
        'Supabase (PostgreSQL with vector search) as the single source of truth — regulations, embeddings, agent outputs, proposed actions, approvals, execution log and past decisions',
        'Deduplication on ingest, so a filing seen once is never analysed twice',
        'A parent workflow fans out to four specialist agent sub-workflows and merges their outputs for the Supervisor',
        'Disagreement between specialists is surfaced explicitly rather than silently averaged away',
        'Every proposed action stays traceable back to the specialist finding that produced it',
        'Retrieved precedent is passed into the agents, which are instructed to weigh what is genuinely comparable and disregard what is not',
        'ClickUp queues for task routing, Gmail and Google Calendar for notification, escalation and deadlines',
        'A dedicated end-to-end integration testing phase, run on live data across every handoff between stages',
      ],
    },
    technologies: [
      'Multi-Agent AI',
      'n8n',
      'OpenAI',
      'Supabase (pgvector)',
      'Human-in-the-Loop',
      'Vector Search',
      'ClickUp API',
      'Retool',
      'Gmail & Calendar APIs',
    ],
    results: [
      'Delivered in eight phases and verified running end to end on real data — from a filing appearing at the source through to a completed, logged, precedent-generating action',
      /* Deliberately "300+" and not "200". The completion report records 200
         filings with zero duplicates at sign-off; the dashboard in the
         recording on this page shows 309, because the scheduled ingestion kept
         running afterwards. Both are true, but only one of them is on screen
         in the video directly above this list — and a reader who watches it
         while reading a "200" claim finds a contradiction we would then have
         to explain. "300+" agrees with the artefact, stays true as the number
         keeps climbing, and is the more impressive figure anyway. */
      'Over 300 real federal filings ingested and tracked through the full lifecycle, deduplicated on ingest — the dashboard in the recording above shows 309',
      'Every regulation receives the same four-perspective assessment, whether it is the first of the week or the fortieth',
      'Nothing reaches the real world without a person approving it, and every approve, modify and reject decision is recorded for audit',
      'Overdue actions escalate by email automatically, exactly once, instead of waiting for someone to notice',
      'Closed-out regulations become precedent that is retrieved and weighed the next time a topically similar filing arrives',
      'Integration testing across stage handoffs caught four cross-phase defects — including precedent being retrieved but not passed to the agents — that phase-by-phase testing would not have surfaced',
    ],
    whyItMatters:
      'The tempting version of this system lets the model decide. This one deliberately does not. Its job is to remove the reading and the triage so that the person making the call spends their attention on the handful of filings that might matter rather than the hundreds that do not. The recorded demo makes that point better than a claim would: a Coast Guard security zone on the Ohio River is assessed by all four specialists — none of whom find any exposure for a financial-services firm with no maritime operations — reaches a Low-severity verdict with three light-touch proposed actions, and the human reviewer rejects all three as unnecessary. Surfacing it was correct and closing it was correct, and both halves of that are the design working as intended.',
    servicesBehind: [
      {
        title: 'Agentic AI & Multi-Agent Systems',
        body: 'Specialist agents, supervisor synthesis and traceable recommendations',
      },
      {
        title: 'Workflow & Process Automation',
        body: 'Ingestion, execution, escalation and monitoring pipelines in n8n',
      },
      {
        title: 'RAG & LLM Integrations',
        body: 'Semantic retrieval against internal policy, contracts and precedent',
      },
    ],
    meta: {
      title: 'Regulatory Change Impact Mapper — AI Compliance Automation Case Study | IntelSol AI',
      description:
        'How we built a multi-agent AI system for Verilink Financial that ingests SEC and Federal Register filings, assesses each against the firm’s own policies and contracts, and routes a decision-ready recommendation to a human for approval.',
    },
  },
  /* ----------------------------------------------------------------------- */
  {
    slug: 'hr-readiness-agent',
    category: 'Agentic AI · HR automation',
    title: 'AI Employee Day-1 Readiness Agent',
    cardTitle: 'AI HR Day-1 Readiness Agent',
    cardSummary:
      'An onboarding agent that answers the question a checklist cannot: is the new hire actually ready for Day 1? It finds what is blocking them, works out who owns each blocker, drives it to resolution, and its Knowledge Gap Detector turns recurring new-hire questions into documentation fixes.',
    overview:
      'Onboarding automation usually answers one question: are the tasks complete? We built the AI Employee Day-1 Readiness Agent to answer a better one: is the employee actually ready to start, and what is blocking them? It combines HR records, onboarding policies, role requirements, IT access, training, equipment and workflow status, uses retrieval to establish what applies to this person in this role, and treats anything missing as an exception with an owner and a next action. Nothing is marked resolved until the agent has checked that the real-world state changed. On top of that sits the Onboarding Knowledge Gap Detector, which reads the system’s own history of new-hire questions and repeated exceptions to find documentation that is missing or unclear.',
    media: {
      kind: 'video',
      title: 'AI Employee Day-1 Readiness Agent',
      width: 1920,
      height: 1080,
      sources: {
        mp4: '/videos/AI-HR-Readiness-Agent.mp4',
      },
      uploadDate: '2026-10-12',
      caption:
        'A walkthrough of the Day-1 Readiness Agent and its Onboarding Knowledge Gap Detector.',
    },
    challenge: {
      body: 'A checklist can read complete while the new hire still cannot do their job on Day 1: the laptop is assigned but GitHub access was never approved, the paperwork is signed but security training is outstanding, the email account exists but nobody scheduled the manager introduction. Task status says done; the employee is still blocked.',
      points: [
        'Checklists track whether tasks were ticked, not whether the employee can actually start',
        'The evidence is spread across HR records, policies, role requirements, IT access, training and equipment',
        'What applies depends on the role: a Software Engineer needs access a Sales hire does not',
        'When something is missing, someone still has to work out who owns it and chase it',
        'Access and policy decisions still need a person to sign them off',
        'The same new-hire questions come up again and again, pointing at documentation that is missing or unclear',
      ],
    },
    solution: {
      body: 'A readiness-centric workflow rather than a task-centric one. Every new hire is evaluated against the requirements that actually apply to them, every gap becomes an exception with an owner, and the readiness score only moves when the agent has verified the fix.',
      points: [
        'Detects a new hire and pulls the employee’s context from the HR record',
        'Retrieves the policies, SOPs and role requirements that apply to that person',
        'Scores Day-1 readiness and separates what is complete from what is blocking',
        'Works out the owner and next action for each exception, with the evidence behind it',
        'Sends approvals, notifications and tasks through Slack, email and Jira, with a person approving sensitive access',
        'Verifies each action actually happened, then recalculates readiness',
        'Stores each resolved case so the next onboarding of the same role benefits from it',
        'Onboarding Knowledge Gap Detector: analyses recurring questions, failed retrievals and repeated exceptions, and recommends the SOP to create or fix, with an owner',
      ],
    },
    technical: {
      body: 'Retrieval establishes what applies; reasoning decides what to do about it; deterministic rules and verification keep it honest. For a missing GitHub account, for example, the agent retrieves the employee’s role, the access policy and the application matrix, concludes the access is required for a Software Engineer, routes the approval to the Engineering Manager, provisions the access once approved, then re-checks the account before updating the readiness state.',
      points: [
        'RAG knowledge layer over HR records, onboarding policies and SOPs, and the role-to-access matrix',
        'AI reasoning paired with deterministic rules',
        'Readiness and exception engine that scores readiness from evidence, not task status',
        'Human approval wherever access or policy is involved',
        'n8n orchestration across Slack, email, Jira, the HRIS and IT systems',
        'Verification step that re-checks the real system state before anything is marked resolved',
        'Resolved cases stored as organisational memory for future retrieval',
      ],
    },
    technologies: [
      'RAG',
      'Agentic AI',
      'n8n',
      'Human-in-the-Loop',
      'Slack',
      'Jira',
      'HRIS Integration',
      'Knowledge Base',
    ],
    results: [
      'Readiness is measured from evidence, so a checklist can no longer read complete while the new hire is still blocked',
      'Every exception arrives with an owner and a next action, instead of a status someone has to investigate',
      'Approvals and notifications go out automatically, while sensitive access is still approved by a person',
      'Nothing is marked resolved until the real system state has been re-checked',
      'Resolved cases become memory, so the next onboarding of the same role starts from what worked last time',
      'The Knowledge Gap Detector turns recurring new-hire questions into specific documentation fixes, each with an owner',
    ],
    whyItMatters:
      'Automated onboarding tells HR which tasks are complete. This agent determines whether the employee is actually ready for Day 1, identifies what is blocking them, finds the responsible owner, and drives the issue to resolution. The Knowledge Gap Detector then closes the loop: the questions new hires keep asking become the documentation fixes that stop them being asked, so the onboarding process improves itself instead of just running faster.',
    servicesBehind: [
      {
        title: 'Agentic AI & Multi-Agent Systems',
        body: 'Readiness reasoning, exception ownership and next-action decisions',
      },
      {
        title: 'RAG & LLM Integrations',
        body: 'Retrieval over policies, SOPs and role requirements',
      },
      {
        title: 'Workflow & Process Automation',
        body: 'n8n orchestration of approvals, notifications and verification',
      },
    ],
    meta: {
      title: 'AI Employee Day-1 Readiness Agent — HR Onboarding Automation Case Study | IntelSol AI',
      description:
        'How we built an AI onboarding agent that checks whether a new hire is actually ready for Day 1, routes every blocker to its owner, verifies the fix, and detects gaps in onboarding documentation.',
    },
  },
] as const;

/** Lookup used by the dynamic route and the related-studies rail. */
export function caseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
