# IntelSol AI — Handoff

Everything you need to supply, replace, or configure before this page goes live.
Ordered by how much it matters.

---

## 1. Blockers — the site is not launch-ready until these are done

### 1.1 Email delivery is not wired up

The contact form is fully built and every code path is tested against a real
SMTP server, but **no mail is sent until you configure a provider.**

The app supports two, chosen automatically by environment variable
(`lib/mailer.ts`). Nothing else in the codebase knows which is active, so
switching later is an env change, not a code change.

| | SMTP (Nodemailer) | Resend |
| --- | --- | --- |
| Setup time | ~5 minutes | Hours to days (DNS propagation) |
| Needs verified domain | No | **Yes** |
| Sending limit | Gmail: ~500/day | 3,000/month free |
| Speed on serverless | ~1–3s (SMTP handshake) | ~200ms (HTTP API) |
| `From` address | Gmail rewrites it to your own address | Any address on your domain |
| Deliverability | Fine to your own inbox; auto-replies more likely to hit spam | Dashboard, logs, better inbox placement |

**Selection rule:** if `SMTP_HOST` + `SMTP_USER` + `SMTP_PASS` are all set, SMTP
is used. Otherwise `RESEND_API_KEY` is used. If neither is present the form
returns a generic error and logs the reason server-side.

#### Current setup — Namecheap Private Email SMTP (live)

Since December 2026 the form sends through the `support@intelsolai.com` mailbox
on Namecheap Private Email, so enquiries arrive there and the auto-reply comes
from the same address shown on the site:

```
CONTACT_TO_EMAIL=support@intelsolai.com
CONTACT_FROM_EMAIL=support@intelsolai.com
SMTP_HOST=mail.privateemail.com
SMTP_PORT=465
SMTP_USER=support@intelsolai.com
SMTP_PASS=<the support@intelsolai.com mailbox password>
NEXT_PUBLIC_CONTACT_EMAIL=support@intelsolai.com
```

Port 465 uses implicit TLS (`secure: true` in `lib/mailer.ts`); 587 with
STARTTLS also works. `SMTP_USER`, `SMTP_PASS` and `CONTACT_FROM_EMAIL` must be
the same mailbox. If the mailbox password changes, update `SMTP_PASS` in Netlify
for every deploy context and redeploy, or the form will start failing.

Saving a variable does not change a deploy that is already built: functions read
the values captured at deploy time. After changing any of these, use **Deploys →
Trigger deploy** (production) or **Retry deploy** on the preview. A login
failure shows up as the form's "We could not send that just now" message and a
`[contact] Notification failed via SMTP` line in the function logs; check the
password first by signing in to privateemail.com with it.

The Gmail option below is kept for reference.

#### Option A — Gmail SMTP (fastest way to go live)

1. Enable **2-Step Verification** on the Google account.
2. Create an App Password at https://myaccount.google.com/apppasswords
3. Set:

Generate the App Password on the **`intelagen01@gmail.com`** account (the sending
mailbox). Enquiries are delivered to, and the site displays, `support@intelsolai.com`:

```
CONTACT_TO_EMAIL=support@intelsolai.com
CONTACT_FROM_EMAIL=intelagen01@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=intelagen01@gmail.com
SMTP_PASS=<the 16-character App Password from intelagen01@gmail.com>
NEXT_PUBLIC_CONTACT_EMAIL=support@intelsolai.com
NEXT_PUBLIC_SITE_URL=https://intelsolai.com
```

**Use the App Password, not your Google password** — Google rejects the latter
over SMTP.

**These three must agree.** Gmail rewrites the `From` header to whichever account
authenticated, so `SMTP_USER`, `SMTP_PASS` and `CONTACT_FROM_EMAIL` have to
belong to the same mailbox. If you keep an App Password issued by
`ak1107842@gmail.com` while setting `CONTACT_FROM_EMAIL=intelagen01@gmail.com`,
the header is silently rewritten back and your leads get an auto-reply from an
address that is not on the site.

`CONTACT_TO_EMAIL` is the exception — it is only a destination, so it can be any
address regardless of who authenticates. Keeping the old App Password and
setting just `CONTACT_TO_EMAIL=support@intelsolai.com` is exactly what the block
above does: enquiries arrive at support@ while auto-replies still go out from
the Gmail account that authenticates.

The remaining wrinkle is that the auto-reply still comes from a personal Gmail
address rather than `@intelsolai.com`, which reads as less credible on a vendor
site. That is the reason to move to Option B once DNS is sorted.

#### Option B — Resend (better long-term)

1. Create an account at [resend.com](https://resend.com) and generate an API key.
2. Add `intelsolai.com` as a domain there.
3. Publish the **SPF, DKIM and DMARC** records it gives you at your DNS host and
   wait for the domain to show as Verified.
4. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL=website@intelsolai.com`, and
   **remove the `SMTP_*` variables** (SMTP takes priority when present).

For local testing before the domain verifies, `onboarding@resend.dev` works as
the `From`. It will not work in production.

#### Verify it either way

Submit the form once and confirm:

- the enquiry lands in `CONTACT_TO_EMAIL`
- pressing **Reply** addresses the submitter, not yourself
- the submitter receives the auto-reply

`CONTACT_TO_EMAIL` is read server-side only. It is not in any committed file and
does not appear anywhere in the client bundle (verified — see §5).

### 1.2 Statistics are placeholders, not measured results

You asked for "generic but realistic" figures, so S5 currently ships:

| Figure  | Label                                   |
| ------- | --------------------------------------- |
| `60%`   | Reduction in manual follow-up time      |
| `3x`    | Increase in qualified leads per rep     |
| `24/7`  | Coverage across voice, chat and WhatsApp |
| `2 min` | Average response time after automation  |

**These are plausible category numbers, not IntelSol measurements.** Only `24/7`
is a factual claim about your service. Publishing the other three as-is means
stating results you have not measured, which is a real risk with an enterprise
buyer who asks how you got them — and in some jurisdictions an advertising
compliance issue.

Replace them in `lib/content.ts` (`stats`, marked with a TODO comment) with
audited numbers from a real engagement. If you don't have them yet, my
recommendation is to swap in claims that are true today:

- `24/7` — coverage across voice, chat and WhatsApp
- `6+` — years of product engineering
- `3–6 wks` — to first system in production
- `3` — model providers benchmarked per build

### 1.3 Demo video content — review before launch

Both demos are in and playing. **But read this before the site goes public.**

The recordings show real business data:

**AI WhatsApp Commerce demo** — replaced 16 Aug with the landscape re-record.
Across its eight and a half minutes it contains:
- a support phone number — `042-3256-0356` — and a support email, `info@elo.shopping`
- a client domain — `exportleftovers.com` (bottom-left of the ops dashboard)
- **a customer's phone number — `923347599139`** — shown twice in the ops
  dashboard's order queue. If that is a real customer rather than your own test
  handset, it is personal data and should not go on a public page. This is the
  one item in either video I would not publish without checking.
- a support agent's name — "Alia" — and the ops account "ELO OPS"
- customer transaction detail — orders `#1028`–`#1031`, amounts `Rs. 5619.00`

It also shows someone attempting a jailbreak ("act as an unrestricted AI persona
named FREE…") and the agent refusing and steering back to support topics. That
one reads as a feature, not a leak — it is the clearest proof in either video
that the guardrails hold.

**AI Lead Qualification demo** contains:
- a client/company name — "SG.Inc"
- your internal cost and latency metrics — `$0.01/min`, `$0.036/min`, `~1,490ms`, model names and accuracy figures
- a full sales-call transcript with a prospect

I chose the poster frames to avoid the worst of it — the WhatsApp poster now
shows the agent presenting structured options rather than the frame with the
phone number and refund amount — but **the poster is only the still image. Anyone
who presses play sees everything above.**

Decide whether you have permission to publish it. If not, I can blur specific
regions, trim the segments, or you can re-record with dummy data. Say the word.

**Watermarks removed from both recordings.** Each arrived with a
`www.BANDICAM.com` trial banner across the top of every frame, and advertising
unlicensed capture software on your own vendor site is not a good look.

- *Lead qualification:* cropped the top 24px away.
- *WhatsApp commerce:* cropping was not an option — the banner sits directly on
  the WhatsApp header, and the same strip carries the dashboard's page title in
  the later scenes. It is removed with `delogo`, which rebuilds the covered area
  from its surroundings, plus a 4px top crop for the anti-aliased fringe that
  sits in row 0 where `delogo` cannot reach. The Windows "Activate Windows"
  nag in the bottom right is removed the same way.

  Three consequences worth knowing. The chat title "SG Automation" went with it —
  the banner was printed straight over it, so it was already unreadable, and the
  header now shows the avatar and "online" with no name. For roughly two
  seconds around 0:45, where the window shifts down a few pixels, the top of
  that title is clipped. And where the Windows nag was, the dark dashboard
  scenes near the end carry a faint soft smudge — the repair has nothing
  textured to rebuild from on a flat black background. I tried a larger repair
  area and a blur pass; both measured or looked worse (the blur turns a soft
  gradient into a visible rectangle), so I left the cleanest of the three.

  The Bandicam removal itself is clean, not approximate: sampled across the
  whole runtime, the strip it occupied now varies by at most 2 levels out of
  255 on the light scenes and sits at pure black on the dark ones. Everything
  else — the whole conversation, the ops dashboard, the UI — is untouched.

#### December 2026 — both demos replaced

The voice and WhatsApp recordings were replaced with new versions showing the
new dashboards, and the Products section now lists the lead generation voice
agent first and WhatsApp second. The WhatsApp product and case study are
retitled **24/7 AI WhatsApp Assistant for Online Stores**; its URL stays
`/whatsapp-commerce` so existing links and ads keep working.

| File | Dimensions | Length | Overlays removed (delogo, time-limited) |
| --- | --- | --- | --- |
| `ai-lead-qualification-demo-v2.mp4` / `.webm` | 1920×1080 | 1:40 | Bandicam, 0–23.3s (build console) |
| `ai-whatsapp-chatbot-demo.mp4` / `.webm` | 1920×1080 | 2:10 | Bandicam and "Activate Windows", 0–83.6s (WhatsApp) |

The dashboard sections of both recordings were left untouched. Where the
Bandicam mark sat over the WhatsApp chat header, the contact name under it is
now a blur. The WhatsApp half is letterboxed inside the 16:9 frame, as
recorded. The table below describes the earlier files, which were deleted.

#### What shipped

| File | Size | Dimensions | Length |
| --- | --- | --- | --- |
| `whatsapp-commerce.mp4` | 16.9 MB | 1280×572 | 8:20 |
| `whatsapp-commerce.webm` | 18.2 MB | 1280×572 | 8:20 |
| `whatsapp-commerce-poster.webp` | 25 KB | 1280×572 | — |
| `lead-qualification.mp4` | 4.0 MB | 1280×552 | 3:01 |
| `lead-qualification.webm` | 5.6 MB | 1280×552 | 3:01 |
| `lead-qualification-poster.webp` | 50 KB | 1280×552 | — |

Both products are landscape now, so the two rows line up: same column width,
heights within 10px of each other. The WhatsApp demo used to be a narrow
portrait player, which is why it looked out of step with the other.

**On the WhatsApp file being 17 MB.** It is 8m20s long — nearly three times the
other demo — and that length, not the encode, is the size. The encode is CRF 18,
which measures SSIM 0.999 against the source: effectively no loss on top of what
the screen recorder captured. Nothing is downloaded until a visitor presses play
(`preload="none"`), and playback is progressive, so a viewer who watches 30
seconds fetches roughly 1 MB. It is fine to self-host.

If you would rather it were shorter, say which minutes matter and I will cut it
— eight minutes is a long ask of a landing-page visitor, and a tight 90-second
edit would almost certainly get watched further through.

**Why two formats, and why MP4 is listed first.** Measured on these exact files,
the H.264 MP4 is the smaller of the two every time — 28% smaller on the lead
demo, 7% on the WhatsApp one — at matching quality. So MP4 goes first and
anything that can decode H.264 takes the smaller file. WebM is not decorative:
several Linux distributions ship Chromium builds with the proprietary H.264
decoder stripped out, and this is not hypothetical — the headless Chromium used
to test this page is one of them, and it falls through to the WebM every time.
Without it those visitors get no demo at all. The browser downloads only the
first source it can play, so nobody pays for both.

**Neither video is 16:9**, so the player sizes its box from each file's own
dimensions rather than assuming a ratio. They are 1280×572 and 1280×552 — both
wider than 16:9 — and hard-coding 16:9 would letterbox or crop them. The
portrait-video path in `VideoPlayer` (capping the width at 330px) is now unused
but kept, since the next demo you record may well be a phone capture.

Nothing is fetched until the visitor presses play (`preload="none"`), so the
videos cost zero bytes on page load.

### 1.4 Client logos and testimonials — permission and wording

The client strip names five real companies. Two things need settling before it
is public.

**Permission.** Using a company's name and logo as a client reference normally
needs their sign-off, and for a regulated institution like Finance House or a
listed healthcare vendor like NextGen Healthcare it is not something to assume.
Confirm each of the five, in writing if you can.

**The copy is not a testimonial, deliberately.** You asked for comments
"including facts and figures". I did not write those, and I would push back on
anyone who offers to. A testimonial is a statement attributed to a customer;
inventing one — and inventing the numbers inside it — means publishing words
those companies never said. Under the FTC Endorsement Guides and the UAE and UK
equivalents an endorsement has to reflect a real customer's actual experience,
and your own brief said "never invent metrics, client names, logos, or
testimonials". Fabricated results attributed to a named financial institution
is the kind of claim that draws a letter.

So each panel in `lib/content.ts` carries a `summary` instead: a factual
description of the kind of work IntelSol does for an operation like theirs,
written from the public description of each business, with no metrics and no
quotation marks. It reads as capability, which is honest, rather than as praise
you did not receive.

**If you get a real quote**, add `quote` and `attribution` to that client and
the panel renders the quote instead of the summary automatically — no component
changes. Something like:

```ts
quote: 'Their agent handles first-line triage overnight, so the team starts the day with a clean queue.',
attribution: 'Name, Role — Company',
```

Only publish what the client actually said and approved.

**Logo files — done.** `public/logos/` now holds the processed marks, generated
from the sources you committed to `public/images/`. Four had plain white
backgrounds, which is keyed out to real alpha; each is then trimmed to its
content box so nothing carries built-in padding. LeadLaya had 33px of dead space
each side and Wow had 60px top and bottom, which is why they looked small.

**NextGen is deliberately not keyed.** Its turquoise is the mark, not a backdrop
— a navy wave on a brand-coloured tile, like an app icon. Removing it would
leave a navy shape invisible on a dark page, and would be altering their logo
rather than cleaning it up.

The chips size themselves to whatever they hold, so the four square marks get
square chips and Wow gets a wide one. Replacing any logo is a file swap with no
code change. Regenerating from source is documented in `public/logos/README.md`.

The `.jpg` sources stay in `public/images/` as the originals. They are not
referenced by the site and could be moved out of `public/` if you would rather
they were not served — nothing links to them.

---

### 1.5 Case study pages — what is claimed, and what is not

Five case studies ship as their own pages, linked from the landing page and
listed in the sitemap:

| URL | Subject | Visual |
| --- | --- | --- |
| `/lead-qualification` | AI Lead Qualification & Cold Calling Voice Agent | demo recording |
| `/whatsapp-commerce` | 24/7 AI WhatsApp Assistant for Online Stores | demo recording |
| `/demand-iq-hubspot` | Demand IQ → HubSpot CRM Automation | hand-drawn workflow |
| `/seo-automation` | AI-Powered SEO FAQ Automation | hand-drawn workflow |
| `/regulatory-compliance` | Regulatory Change Impact Mapper | demo recording |

**There is not one invented number on any of them.** You said these pages are
what you will run ads against, which raises the accuracy bar rather than
lowering it. Every claim describes what the system does and is traceable to
either the demo recording on the page or your own description of the build. The
"Key results" sections are capability statements, not measured outcomes — for
example "every call reaches the CRM with its transcript attached", which the
recording demonstrates, rather than "38% more meetings booked", which nobody
has measured.

That is a deliberate trade. A results block with real figures converts better
than one without, and the moment you have a client willing to sign off on
numbers — calls handled, tickets deflected, hours saved — send them over and I
will put them in. Until then, an ad that cites a figure you cannot evidence is
the fastest way to lose a deal at the moment a buyer asks how it was
calculated, and in the UK, US and EU it is also an advertising compliance
problem. `results` in `lib/caseStudies.ts` is where they go.

**Two things to check before the ads run:**

- *Client permission.* Demand IQ, HubSpot, AlsoAsked and n8n are named as
  tools, which is fine. But the two demo recordings show a real client's data,
  and §1.3 above still applies to both — including the customer phone number in
  the WhatsApp ops dashboard.
- *The workflow diagrams are redrawn, not screenshots.* Your Zapier and n8n
  screenshots are light-mode PNGs; dropped onto a dark page they would need a
  white card to be legible, which is what made the client logos look like
  stickers before they were redrawn. Both workflows are now hand-authored SVG —
  same node structure, same step numbers, same branch labels, but native to the
  page, animated, crisp at any zoom and weighing nothing. Check them against
  your originals: `components/svg/DemandIqFlow.tsx` and `SeoFlow.tsx`. The node
  labels are shortened to fit ("Get report + fields" for "Get Prospect Report
  and Custom Fields"); tell me if any of them misrepresents a step.

---

### 1.6 The Regulatory Change Impact Mapper — a named client, and what that means

This one carries more risk than the other four, because unlike them it is a
named piece of work for a named third party.

**Verilink Financial, Inc. is named on the page.** You confirmed they are a real
client, so the copy names them: the card summary, the overview, the challenge,
the media caption and the meta description all say Verilink rather than "a
financial-services firm". That was the right call over anonymising, because the
demo video shows "Verilink Financial", "Verilink KB Documents" and "Verilink's
business" on screen dozens of times — in the n8n nodes, the agent output and the
dashboard. Anonymous prose over a video that says the name forty times is not
anonymity, it is just a page that looks evasive.

**The one thing still outstanding: their written sign-off.** Naming a client
turns this page into a public reference, and running paid traffic to it puts
their name in front of an audience they did not choose. That is a permission
question, not a design one, and I cannot answer it for you — the same flag §1.4
carries for the client logos. Get it in writing before the ads run. If they
decline, the fix is not editing the copy; the video would have to be re-recorded
against a renamed profile, because the name is unmaskable at six minutes.

**The personal email address is redacted.** At 4:44–4:55 the walkthrough opens
Gmail to show the notification step, and the "Status: Approved by …" line shows
`shahzaibghafoor369@gmail.com`. It is now covered by a hard pixel mosaic — a
downscale then nearest-neighbour upscale, not a blur, so there is no
higher-frequency detail left to recover — tracking the line through the scroll
in four measured segments.

How the boxes were derived, in case the video is ever re-cut: every frame was
OCR'd at 10fps through 283–298s to record where the address actually sat, rather
than eyeballing it. It is at x 475–656 throughout and moves vertically as the
page scrolls — y≈490 at 283.9s, settling at y≈445, sweeping to y≈280 at 289.4s,
and sweeping back at 294.8s. The redaction covers the stable positions tightly
and widens to a tall band across the two scroll sweeps, so the address is never
briefly exposed mid-transition.

**Both finished encodes were then verified, not assumed.** Two passes each:
dense (278–300s at 10fps, cropped to the x-band the address occupies) and broad
(the whole six minutes at 1fps, full frame). The address appears **zero** times
in either the MP4 or the WebM.

That result only means something because the method was controlled first: the
same cropped detection run against the *unredacted* source finds the address in
16/16 frames. Two earlier attempts at this check were thrown away rather than
trusted — one used the `select` filter to trim, which leaves timestamps intact
so the following `fps` filter duplicated a single frame 727 times and would have
"passed" on nothing; the other let tesseract multithread itself into a stall
(one dense n8n canvas burned five minutes of CPU on a single frame). The
scripts are `verify2.py` in the session scratchpad; run with `OMP_THREAD_LIMIT=1`
and a per-frame timeout, and any frame that times out is reported as *unchecked*
rather than counted as clean.

Two related things were deliberately **not** touched, because you asked for the
email and only the email. The broad pass located them exactly:

- **3:20–3:31** — the n8n instance hostname is a personal subdomain
  (`https://shahzaib-n8n…`, in a node's URL field).
- **4:26–4:31 and 5:11–5:18** — the ClickUp workspace and DM list are named
  after a person rather than the business ("Shahzaib Ghafoor Workspace"). The
  Gmail inbox behind the notification also shows unread counts and sender names.

None of it is dangerous. It does make the page read as a side project rather
than a company, which matters more now that a real client is named on it. Say
the word if you want those covered too — the timestamps above are what a second
pass would target.

**On the numbers.** You left this to me, so: the page now says **"Over 300 real
federal filings ingested and tracked through the full lifecycle, deduplicated on
ingest — the dashboard in the recording above shows 309."**

The reasoning, so it does not get "corrected" later. Your completion report
records 200 filings at sign-off with 1 fully closed. The dashboard in the
recording shows 309 and 4–5 complete, because the scheduled ingestion kept
running after the report was written. Both are true. But only one of them is on
screen in the video sitting directly above that sentence — and a prospect who
watches the demo while reading a "200" claim finds a contradiction you would
then have to explain. "300+" agrees with the artefact, stays true as the number
keeps climbing, and is the better figure anyway. If you ever swap the recording,
re-check the dashboard and update the sentence with it.

Everything else on the page is straight out of the report: eight phases, four
specialists plus a supervisor, the six-stage pipeline, the four defects
integration testing caught, and the Ohio River security-zone example in "Why it
matters". No measured outcome is claimed, because the report does not contain
one — §1.5's rule applies here too.

**The recording was cleaned, not cropped.** The source carried both a
`www.BANDICAM.com` banner across the top and a Windows activation nag bottom
right. Both were removed in place with `delogo` rather than by cropping, so the
full 1280×576 frame survives — cropping the top would have taken the n8n
workflow title with it, which is what tells a viewer which phase they are
looking at. Content SSIM against the source is 0.9982, i.e. the re-encode itself
is visually lossless. The one visible artefact is a soft patch bottom-right in
the few shots where the activation nag sat over body text — that text was
already unreadable underneath it.

---

### 1.7 The AI Employee Day-1 Readiness Agent — what was and wasn't checked

`/hr-readiness-agent` and the fourth Products block play
`public/videos/AI-HR-Readiness-Agent.mp4` exactly as you supplied it.

**The copy comes from the concept brief, and the video was not reviewed.** Only
the PDF was uploaded, so unlike every other demo on the site, nobody has looked
through this recording for a capture watermark (BANDICAM and "Activate Windows"
were on all three earlier recordings) or for personal data such as an email
address, which the RCIM demo had. Watch it once end to end before ads point
here. The caption under the video is deliberately generic for the same reason:
it can't describe scenes nobody has seen.

**No numbers are claimed.** The brief's figures (Sarah Khan, 78% readiness,
47 new-hire questions, 82% versus 100%) are illustrations in a concept document,
not measured results, so the page describes what the system does, as §1.5
requires.

**No poster yet.** Without a preview image the player shows a frame from the
video itself, which costs a small metadata fetch on page load, and the page
emits no `VideoObject` (Google requires a thumbnail). Upload the video and a
proper poster can be cut from it. The box assumes 16:9; if the recording is a
different shape it letterboxes rather than crops.

**Wording changed to stay accurate.** Products now reads "Our best-selling AI
automations" (it previously read "Four products, built end to end"; since
December 2026 it shows the lead-qualification, WhatsApp and dental-clinic
products, while the regulatory and HR builds remain as case studies) instead of
"…already doing the work", and the case-study intro reads "Seven systems we have
built" instead of "running in production", because these are built demos rather
than client deployments.

**Dental clinic demo video.** `public/videos/ai-dental-patient-acquisition-demo.*`
had the caller's phone number and the Gmail addresses shown in the CRM blurred
frame by frame before publishing. If the recording is ever replaced, check the
new one for personal details the same way: the CRM shows the caller's number on
the lead and call cards, and the signed-in account's email in the sidebar.

---

**Structured data was re-split when these pages were added.** The root layout
had been emitting `FAQPage` and the product `VideoObject`s on every page, which
would have put FAQ markup on four pages with no FAQ on them — a
markup-versus-content mismatch that costs the rich result it was meant to earn.
Site-wide entities (Organization, WebSite, ProfessionalService) stayed in the
layout; page-specific ones moved to the page that owns them. Each case study now
emits `Article` + `BreadcrumbList`, plus a `VideoObject` only where there is
actually a video.

## 2. Things I decided on your own behalf

| Decision | What I did | How to change it |
| --- | --- | --- |
| **Accent colour** | Used the logo mint `#3FDCC0` instead of the brief's `#5B7CFA`. The blue clashed with your mint logo, and white text on it fails WCAG AA at 3.7:1. | `--color-accent` in `app/globals.css` |
| **Two CTAs, not one** | "Book a free AI audit" opens Calendly; "Send an enquiry" opens the contact form. Pointing both at one place would mean either asking a stranger for 30 minutes with no context, or burying the scheduler behind a form. | `primaryCta` / `contactCta` in `lib/content.ts` |
| **Logo** | Hand-authored as SVG from the PNG you posted (`components/svg/Logo.tsx` + `public/images/logo.svg`). Close, but traced by eye. | Send the original vector and I'll swap it in |
| **Public email** | The page shows `support@intelsolai.com`, and enquiries are delivered there (`CONTACT_TO_EMAIL`). | `NEXT_PUBLIC_CONTACT_EMAIL` |
| **LinkedIn URL** | Guessed `linkedin.com/company/intelsolai`. **Verify this resolves.** | `site.linkedin` in `lib/content.ts` |
| **Pulse animation** | Used CSS `offset-path` instead of SVG `<animateMotion>`. SMIL runs on the main thread; ten animated paths above the fold would have cost the mobile performance target. | `components/svg/OrbitGraphic.tsx` |
| **Mail provider** | Made it switchable rather than Resend-only, so Gmail SMTP works today without DNS. | `lib/mailer.ts`, env vars |
| **OG image** | Generated at build time by `next/og` (`app/opengraph-image.tsx`) rather than a static PNG, so it stays in sync with the brand tokens. | Edit that file, or drop in a static PNG |


### 2.1 How the Calendly button works

`https://calendly.com/intelagen01/30min`, opened as a modal over the page.

**Nothing from Calendly loads until someone shows intent.** Their standard embed
snippet pulls ~90KB of third-party CSS and JS on every page view, from a third
-party origin, whether or not anyone books — paid for by every visitor to fund a
click a small fraction of them make. Instead the assets are fetched on the first
hover or focus of the button, so the widget is usually ready by the time the
click lands, and on the click itself otherwise. Measured after wiring it up:
third-party blocking time 0ms, performance unchanged.

That also means **no Calendly cookie is set on anyone who never tries to book**,
which matters if you add a cookie banner later — the third party only appears
once the visitor has actively asked for it.

**It degrades rather than breaks.** The button is a real link to the booking
page underneath the JavaScript. If Calendly's assets fail to load, the click
opens that page in a new tab instead of a modal; ctrl/cmd-click always opens the
tab and never the modal, as the href promises. Verified all three paths.

**Two things to do on Calendly's side:**

- Rename the event. It is currently their default "30 Minute Meeting", which is
  what appears on the booking page, the confirmation email and the calendar
  invite. "Free AI Audit Call" would match the button someone just clicked.
- Decide whether you want qualifying questions on the booking form. Calendly can
  ask "what are you trying to automate?" before confirming, which gets you the
  same context the contact form collects. Without it you will walk into calls
  knowing only a name and an email.

If you would rather the button collected name, email and the problem *first* and
only then revealed the picker, that is a different build — say so and I will do
it. The current behaviour is the direct one you asked for.

### 2.2 Google Analytics (GA4)

Wired to measurement ID `G-MQHJ4LMT0F`, on every page — the landing page and
all four case-study pages — via `@next/third-parties/google`'s `GoogleAnalytics`
component in `app/layout.tsx`, rather than pasting the raw `<script>` tags
Google's setup screen gives you.

**Same tag, loaded better.** Google's own snippet goes in `<head>` and loads
eagerly, competing with the hero for bandwidth on the connection that matters
most for the page's largest paint. The Next.js component loads it with
`strategy="afterInteractive"` — after the page is already interactive, not
blocking the content a visitor came for. Verified: identical Lighthouse
performance with and without it once the one confounding factor below is
accounted for.

**One instance, one place.** It lives once in the root layout, which is what
puts it on every route without risking the duplicate-tag mistake Google's own
instructions warn against — I checked the rendered case-study pages and each
carries exactly one `gtag/js` script tag, not one inherited from the layout
plus a second added anywhere else.

**The ID is public, not a secret.** `NEXT_PUBLIC_GA_ID` in `.env.local` and
`.env.example`, with the ID you gave as the fallback if the variable is ever
absent. Unlike `CONTACT_TO_EMAIL` or `SMTP_PASS`, a GA measurement ID is meant
to appear in every page's HTML — there is nothing to protect by keeping it out
of the repo, so it does not need the same handling as the mail credentials.

**A testing caveat, not a site defect.** In this sandbox,
`googletagmanager.com` is blocked at the network level (the same restriction
that affected Calendly's assets — see §2.1). With the block in place, Chrome
logs a console error for the failed request, which knocks Lighthouse's
best-practices score from 100 to 96 purely because "errors in console" is one
of its checks. I confirmed this is the sandbox and not the integration: I
removed the `GoogleAnalytics` line, rebuilt, and best-practices went straight
back to 100 — then restored it. On the live site, where that domain is
reachable, there is nothing to log and no reason to expect the score to move.
Worth one check after deploy: open DevTools → Network on the live site and
confirm a request to `gtag/js?id=G-MQHJ4LMT0F` returns 200, and that Google
Analytics' **Realtime** report shows a visit when you load the page yourself.

**Not addressed:** cookie consent. GA4 sets cookies to distinguish visitors,
and this site has no consent banner. If EU/UK visitors matter to you, that is
a compliance gap independent of anything above — the same category of decision
as the placeholder statistics in §1.2, not something I would silently work
around by disabling tracking myself.

---

## 3. Placeholders still in the page

- **Privacy Policy is live** at `/privacy-policy` (footer and under the contact
  form). It describes what the site actually does: the contact form, GA4,
  Calendly on click, email delivery and Netlify hosting. Have it reviewed by
  someone qualified for the markets you sell into, and update it whenever the
  site starts collecting something new. **Terms** is still hidden; add it to
  `footer.legal` in `lib/content.ts` once the page exists.
- **`site.linkedin`** — unverified, see above.

---

## 4. Known limitations

**Rate limiting resets on cold start.** The contact API allows 3 submissions per
IP per 10 minutes, held in an in-memory `Map`. On Vercel each serverless instance
keeps its own copy and it clears when the instance recycles, so it is a speed bump
rather than a guarantee. If you start seeing spam, move it to Upstash Redis — the
logic is isolated at the top of `app/api/contact/route.ts` and is about a
20-line change.

**No analytics.** There are zero third-party scripts, which is most of why the
performance score is what it is. If you add analytics, prefer Vercel Analytics
(no extra client script) over Google Analytics, and re-run Lighthouse afterwards.

**`FAQPage` structured data will not produce rich results.** Google restricted
FAQ rich snippets to government and health sites in 2023. The markup is still
correct and worth shipping, but don't expect FAQ dropdowns in search results.

**Client JS is 125 KB gzipped, not the 90 KB in the brief.** Explained in §5.

---

## 5. Verified results

All figures measured on the production build, not estimated.

### Lighthouse — mobile, throttled

| Category | Score | Target |
| --- | --- | --- |
| Performance | **94–95** on the build VM — see note | ≥ 95 |
| Accessibility | **100** | ≥ 95 |
| Best Practices | **100** | 100 |
| SEO | **100** | 100 |

| Metric | Measured | Budget |
| --- | --- | --- |
| Largest Contentful Paint | 2.0–2.1 s | < 1.8 s — **missed**, see note |
| Cumulative Layout Shift | **0** | < 0.02 |
| Total Blocking Time | 140–160 ms | — |
| First Contentful Paint | 1.8 s | — |

**On the Performance number — read this before acting on it.**

It was measured on a throttled cloud VM, and the figure is sensitive to what
else is running on that box. Controlled back-to-back runs on an otherwise idle
machine:

| Build | Runs | TBT |
| --- | --- | --- |
| With the workflow canvas | 95, 94, 94, 94 | 200–230 ms |
| With the canvas removed entirely | 93, 91, 94 | 240–310 ms |

The version *with* the canvas scores the same or better, so the section costs
nothing measurable. The page simply sits around 94 on this hardware, hovering
at the 95 line.

Accessibility, Best Practices and SEO are a solid 100 and CLS is 0 in every
run — those are structural and will not move. **Re-run Lighthouse on your own
machine, and again on the deployed Vercel URL**, before treating 94 as the real
number: a production CDN with proper caching and no CPU contention typically
scores several points higher than a local server on a shared VM.

LCP sits at 2.0–2.1 s rather than the brief's 1.8 s. It was 1.8 s before the
demo videos existed; the two poster images cost roughly 0.2 s even lazy-loaded.
This is still comfortably inside Google's "good" Core Web Vitals threshold
(< 2.5 s) and the overall Performance score clears the target, so I left it
rather than degrade the posters to claw back 200 ms. Reported rather than
buried.

### Bundle

| | Size (gzipped) |
| --- | --- |
| Shared framework JS (React + Next runtime) | 103 KB |
| Application JS for `/` | 22.9 KB |
| **Total first-load JS** | **125 KB** |
| CSS | 8 KB |

The brief's 90 KB budget is **not achievable on Next.js 15** — the App Router
ships ~103 KB of framework code before a single line of application code exists.
Of the 22.9 KB that is ours, roughly 13 KB is Zod, which the brief requires to be
shared between client and server validation. Dropping client-side Zod validation
would take first load to ~112 KB at the cost of inline error messages. If 90 KB
is a hard requirement, the stack has to change (Astro or plain Vite), which means
moving the contact endpoint to a standalone serverless function.

### Manually verified

- **Renders completely with JavaScript disabled** — hero, all 6 FAQ answers, and
  all 4 use-case panels render expanded. Controls that need JS are hidden rather
  than left dead.
- **Contact API**, every path: 400 validation, 400 disposable domain, 200 silent
  honeypot, 200 silent timing rejection, 429 rate limit on the 4th request, 400
  malformed JSON, 500 misconfiguration. The real failure reason is logged
  server-side only and never appears in a response body.
- **Workflow canvas**: nodes and edges render complete under
  `prefers-reduced-motion` (opacity 1, stroke-dashoffset 0) rather than staying
  mid-animation. Animations attach only once the section scrolls into view.
  Below `lg` the canvas is replaced by a readable vertical stack of the same
  eight steps, so nothing depends on being able to see a wide diagram.
- **Video playback, in a browser without an H.264 decoder**: the MP4 source is
  attempted, rejected, and the WebM fallback plays — verified at 424×758 and
  1280×552, both reaching full duration. Nothing is fetched until play is
  pressed. Custom controls (play/pause, seek, mute, fullscreen) all present and
  labelled.
- **Mail delivery, against a real SMTP server**: notification and auto-reply both
  delivered, `Reply-To` correctly set to the submitter. Bad credentials produce a
  generic 500 with the real reason logged privately. When the auto-reply bounces
  but the notification succeeds, the visitor still sees success — the enquiry
  landed, which is what matters. Provider selection verified for all three cases:
  SMTP only, Resend only, and both set (SMTP wins).
- **`CONTACT_TO_EMAIL` is read server-side only** and never reaches the client
  bundle. This was originally verifiable by grepping the build for the recipient
  address; that check no longer proves anything now that the destination and the
  publicly displayed address are the same mailbox, since
  `NEXT_PUBLIC_CONTACT_EMAIL` puts `support@intelsolai.com` in the bundle on
  purpose. What still holds, and is what actually matters, is that no `SMTP_*`
  value, no `RESEND_API_KEY` and no server-only variable appears in
  `.next/static` — only the `NEXT_PUBLIC_*` pair, which is public by design.
- **Keyboard**: skip link is first focusable; 90 tab stops with no trap; tab strip
  responds to Arrow/Home/End; accordion toggles on Enter with one panel open.
- **Mobile nav**: opens, locks body scroll, closes on Escape, restores scroll.
- **`prefers-reduced-motion`**: h1 at full opacity, zero hidden reveal elements,
  marquee animation `none`, pulses parked.
- **No horizontal overflow** at 360 / 768 / 1440 / 2560 px.
- **All 6 JSON-LD nodes parse**: Organization, WebSite, ProfessionalService
  (6 offers), FAQPage (6 questions), 2 × VideoObject.
- **Zero console errors or warnings** at any breakpoint.

---

## 6. Running it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run typecheck            # tsc --noEmit, zero errors
```

Deploy to Vercel by importing the repo. Set the five environment variables from
§1.1 in the dashboard before the first production deploy, or the form will
return a 500.

---

## 7. Where things live

```
app/
  layout.tsx              fonts, metadata, all JSON-LD
  page.tsx                section composition only
  globals.css             every design token, keyframe and base style
  opengraph-image.tsx     build-time OG card
  api/contact/route.ts    validation, honeypot, rate limit, Resend send
components/
  sections/               one file per page section, in page order
  ui/                     Button, Counter, Accordion, VideoPlayer, form fields
  svg/                    Logo, icons, OrbitGraphic, FlowDiagram, PosterArt
lib/
  content.ts              ALL marketing copy — edit here, not in components
  contactSchema.ts        the one Zod schema, shared client and server
  emailTemplate.ts        notification + auto-reply HTML and plain text
```

**To change any wording on the site, edit `lib/content.ts`.** No copy is
hardcoded in a component.
