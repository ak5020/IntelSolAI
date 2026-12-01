import type { Metadata } from 'next';

import { Footer } from '@/components/sections/Footer';
import { Logo } from '@/components/svg/Logo';
import { BookCall } from '@/components/ui/BookCall';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ScrollTop } from '@/components/ui/ScrollTop';
import { primaryCta, site } from '@/lib/content';

/* ---------------------------------------------------------------------------
   /privacy-policy

   Describes what THIS site actually does with personal data, and nothing it
   doesn't: the contact form, Google Analytics, the Calendly scheduler (loaded
   only when someone clicks to book), email delivery and Netlify hosting. If
   any of those change — a new form field, a chat widget, a cookie banner —
   this page has to change with it.

   A static route, so it wins over the app/[slug] catch-all.
--------------------------------------------------------------------------- */

const LAST_UPDATED = '1 December 2026';

const title = 'Privacy Policy | IntelSol AI';
const description =
  'How IntelSol AI collects, uses and protects personal information submitted through intelsolai.com, including the contact form, analytics and call booking.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    type: 'website',
    url: `${site.url}/privacy-policy`,
    siteName: site.name,
    title,
    description,
  },
};

type Section = { id: string; heading: string; body: React.ReactNode };

const mail = (
  <a href={`mailto:${site.email}`} className="text-text underline underline-offset-4 hover:text-accent">
    {site.email}
  </a>
);

const sections: Section[] = [
  {
    id: 'who-we-are',
    heading: 'Who we are',
    body: (
      <p>
        IntelSol AI (“we”, “us”) builds AI automation and software for businesses. This policy
        explains what personal information we collect through {site.domain}, why we collect it,
        and the choices you have. For any privacy question, email {mail}.
      </p>
    ),
  },
  {
    id: 'what-we-collect',
    heading: 'What we collect',
    body: (
      <>
        <p>
          <strong className="text-text">Information you give us.</strong> When you send an
          enquiry through the contact form we receive your name, work email, and message, plus
          your company, the service you’re interested in and your budget range if you choose to
          share them. If you email us directly, we receive whatever your email contains.
        </p>
        <p>
          <strong className="text-text">Booking a call.</strong> The “Book a free AI audit”
          button opens Calendly, a third-party scheduler. Calendly only loads after you click it,
          and anything you enter there is handled under{' '}
          <a
            href="https://calendly.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text underline underline-offset-4 hover:text-accent"
          >
            Calendly’s privacy notice
          </a>
          .
        </p>
        <p>
          <strong className="text-text">Information collected automatically.</strong> We use
          Google Analytics to understand how the site is used: pages visited, approximate
          location, device and browser type, and how you arrived. Google Analytics uses cookies to
          tell visits apart. Our hosting provider also processes standard technical data, such as
          IP addresses, to serve the site and keep it secure. The contact form briefly checks your
          IP address to limit spam; we don’t store it with your enquiry.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    heading: 'How we use it',
    body: (
      <>
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>To reply to your enquiry and send an automatic confirmation that we received it.</li>
          <li>To discuss, scope and deliver work you ask us about.</li>
          <li>To understand which pages are useful and improve the site.</li>
          <li>To protect the site and the contact form from spam and abuse.</li>
        </ul>
        <p>
          We don’t sell your information, add you to marketing lists, or share it with anyone for
          their own marketing.
        </p>
      </>
    ),
  },
  {
    id: 'who-we-share-it-with',
    heading: 'Who we share it with',
    body: (
      <>
        <p>We only share personal information with service providers that help us run the site:</p>
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>
            <strong className="text-text">Netlify</strong>, which hosts the website.
          </li>
          <li>
            <strong className="text-text">Our email provider</strong>, which delivers contact-form
            messages to us and the confirmation email to you.
          </li>
          <li>
            <strong className="text-text">Google Analytics</strong>, for site usage statistics.
          </li>
          <li>
            <strong className="text-text">Calendly</strong>, if you choose to book a call.
          </li>
        </ul>
        <p>
          These providers may process data outside your country. We may also disclose information
          if the law requires it.
        </p>
      </>
    ),
  },
  {
    id: 'how-long-we-keep-it',
    heading: 'How long we keep it',
    body: (
      <p>
        We keep enquiries for as long as we need them to respond and to manage any work that
        follows, then delete them. Google Analytics data is kept according to the retention
        setting on our analytics account. You can ask us to delete your information at any time.
      </p>
    ),
  },
  {
    id: 'cookies',
    heading: 'Cookies',
    body: (
      <p>
        Google Analytics sets cookies to measure visits. We don’t use advertising cookies. You can
        block or delete cookies in your browser settings, or install the{' '}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
          className="text-text underline underline-offset-4 hover:text-accent"
        >
          Google Analytics opt-out add-on
        </a>
        . The site works normally without them.
      </p>
    ),
  },
  {
    id: 'your-choices',
    heading: 'Your rights and choices',
    body: (
      <p>
        You can ask us to show you the personal information we hold about you, correct it, delete
        it, or stop using it. Email {mail} and we’ll reply within 30 days. Depending on where you
        live, you may also have the right to complain to your local data protection authority.
      </p>
    ),
  },
  {
    id: 'security',
    heading: 'Security',
    body: (
      <p>
        The site is served over HTTPS, and enquiries go only to the people who need them to reply.
        No system is completely secure, but we take reasonable steps to protect your information.
      </p>
    ),
  },
  {
    id: 'children',
    heading: 'Children',
    body: (
      <p>
        This site is for businesses. It isn’t aimed at children, and we don’t knowingly collect
        information from anyone under 16.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    body: (
      <p>
        If we change how we handle personal information, we’ll update this page and the date at
        the top.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Same simplified header as the case study pages: the way home and the CTA. */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/[0.88] backdrop-blur-xl">
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <a href="/" aria-label="IntelSolAI home" className="inline-flex shrink-0 items-center">
            <Logo />
          </a>
          <BookCall
            url={primaryCta.href}
            label={primaryCta.label}
            className="!min-h-[44px] whitespace-nowrap !px-3.5 !py-2.5 !text-[0.82rem] sm:!px-4 sm:!text-[0.9rem]"
          />
        </div>
      </header>

      <main id="main">
        <article className="shell" style={{ paddingBlock: 'clamp(40px, 6vh, 72px)' }}>
          <a
            href="/"
            className="mono inline-flex min-h-[44px] items-center gap-2 text-muted transition-colors duration-150 hover:text-text"
          >
            ← Back to home
          </a>

          <header className="mt-8 max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)]">Privacy Policy</h1>
            <p className="mono mt-5 text-muted">Last updated {LAST_UPDATED}</p>
          </header>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            {/* On this page — desktop only; on phones the sections are short enough to scroll. */}
            <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
              <ul className="sticky top-[104px] flex flex-col gap-2.5 border-l border-line pl-5">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[0.9rem] text-muted transition-colors duration-150 hover:text-text"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex max-w-3xl flex-col gap-12 lg:col-span-9">
              {sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id}>
                  <h2 id={section.id} className="text-[clamp(1.3rem,2.2vw,1.65rem)]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 flex flex-col gap-4 text-body">{section.body}</div>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
