import type { Metadata } from 'next';
import Link from 'next/link';
import { PORTFOLIO_FACTS, SITE_URL } from '@/data/site-config';

const personId = `${SITE_URL}/#person`;
const aboutUrl = `${SITE_URL}/about`;
const linkedInUrl = 'https://www.linkedin.com/in/pkavuri/';
const githubUrl = 'https://github.com/prasad-kavuri';

const profileStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${aboutUrl}#profile-page`,
  url: aboutUrl,
  name: 'Prasad Kavuri — Head of AI Platform & Agentic Solutions',
  description:
    'Canonical profile page for Prasad Kavuri, an AI platform executive focused on production AI platforms, agentic AI, AI governance, AI FinOps, and enterprise adoption.',
  mainEntity: {
    '@type': 'Person',
    '@id': personId,
    name: 'Prasad Kavuri',
    jobTitle: 'Head of AI Platform & Agentic Solutions',
    description:
      'AI platform executive focused on production AI platforms, agentic AI, AI governance, AI FinOps, and enterprise adoption. Currently Head of AI Platform & Agentic Solutions at Zip.',
    url: aboutUrl,
    sameAs: [
      linkedInUrl,
      githubUrl,
      SITE_URL,
      `${SITE_URL}/resume.md`,
      `${SITE_URL}/.well-known/ai-agent-manifest.json`,
    ],
    image: [`${SITE_URL}/profile-photo.jpg`, `${SITE_URL}/og-image.jpg`],
    knowsAbout: [
      'Agentic AI',
      'LLM orchestration',
      'RAG',
      'Vector search',
      'AI governance',
      'AI FinOps',
      'Enterprise AI platform engineering',
      'Multi-agent systems',
      'LLMOps',
      'Evaluation frameworks',
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'AI Engineering Executive',
    },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Northern Illinois University' },
      { '@type': 'CollegeOrUniversity', name: 'Osmania University' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'professional',
      email: 'vbkpkavuri@gmail.com',
      url: linkedInUrl,
    },
  },
};

export const metadata: Metadata = {
  title: 'About Prasad Kavuri',
  description:
    'Canonical executive profile for Prasad Kavuri, Head of AI Platform & Agentic Solutions at Zip, focused on production AI platforms, governance, AI FinOps, and enterprise adoption.',
  alternates: {
    canonical: aboutUrl,
  },
  openGraph: {
    title: 'About Prasad Kavuri — Head of AI Platform & Agentic Solutions',
    description:
      'Canonical executive profile for production AI platform leadership, agentic AI, governance, and enterprise adoption.',
    url: aboutUrl,
  },
};

const currentRole = {
  title: 'Head of AI Platform & Agentic Solutions',
  company: 'Zip',
  period: 'July 2026 - Present',
  summary: 'Leading the strategy, architecture, and development of Zip\'s enterprise AI platform on Google Cloud and the Gemini Enterprise Agent Platform, for internal business workflows and customer-facing agent experiences. Remit spans GEAP integration with Zip-owned AI capabilities, a governed Agent Builder, agent identity and governed tool access, secure enterprise integration, model selection, evaluation, observability, and AI FinOps, plus the roadmap for payment and support agents with policy controls and human oversight for consequential actions, in a regulated financial-services environment.',
};

const priorRoles = [
  'Head of AI Engineering, Krutrim',
  'Senior Director of Engineering, Ola',
  'Head of Infrastructure and Services, HERE Technologies',
  'Director of Engineering — Highly Automated Driving, HERE Technologies',
];

const proofPoints = [
  '200+ engineers led',
  '70%+ AI infrastructure cost reduction',
  '13,000+ B2B customers enabled',
  `${PORTFOLIO_FACTS.productionDemoCount} production AI demos / platform patterns`,
];

const testimonials = [
  {
    quote:
      "Prasad is a strategic, technically astute, and highly influential leader who I would gladly work for or with again. His leadership is defined by exceptional attention to detail, crucial for managing complex engineering platform initiatives.",
    name: "Josh Lynn",
    title: "Senior Engineering Leader",
    company: "Krutrim",
    relationship: "Direct report",
    date: "2025-12-06",
    dateDisplay: "December 2025",
  },
  {
    quote:
      "Prasad's ability to assemble high-performing teams that are always aligned towards delivering tangible business value is remarkable. His commitment is evident in his deep involvement in shaping architecture, refining processes, and meticulously tracking KPIs.",
    name: "Anoop Kabra",
    title: "Director of Engineering",
    company: "HERE Technologies",
    relationship: "Peer · 15+ year colleague",
    date: "2023-08-09",
    dateDisplay: "August 2023",
  },
  {
    quote:
      "A fantastic team player and a great mentor, Prasad has helped in shaping the career of hundreds of people who have worked with him. He adapts quickly to new challenges — be it technology or domain.",
    name: "Subhendu Roy",
    title: "Sr. Director of Engineering",
    company: "HERE Technologies",
    relationship: "Cross-team peer",
    date: "2021-01-14",
    dateDisplay: "January 2021",
  },
  {
    quote:
      "With his strongest desire to drive teams efficiently, he pays attention to each team member's strengths and delegates work accordingly. I highly recommend Prasad as a strong leader of people and technology to any organization.",
    name: "Syamkumar Abburi",
    title: "Senior Engineering Manager",
    company: "HERE Technologies",
    relationship: "Direct report",
    date: "2020-11-17",
    dateDisplay: "November 2020",
  },
];

const canonicalLinks = [
  { href: '/for-recruiters', label: 'For Recruiters' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/governance', label: 'Governance' },
  { href: '/demos', label: 'Demos' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/api/resume-download', label: 'Resume (PDF)' },
  { href: '/resume.md', label: 'Resume Markdown' },
  { href: '/llms.txt', label: 'llms.txt' },
  { href: '/llms-full.txt', label: 'llms-full.txt' },
  { href: '/.well-known/ai-agent-manifest.json', label: 'AI Agent Manifest' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <section className="mx-auto max-w-4xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Canonical Entity Profile</p>
        <h1 className="mt-3 text-4xl font-bold">Prasad Kavuri</h1>
        <p className="mt-2 text-lg text-foreground">Head of AI Platform & Agentic Solutions at Zip</p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">
          AI Platform Executive focused on production AI platforms, agentic AI, AI governance,
          AI FinOps, and enterprise adoption. At Zip, leading an enterprise AI platform on Google Cloud
          and the Gemini Enterprise Agent Platform for internal workflows and customer-facing agents.
          Based in the Chicago area / Naperville, IL.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Email: <a className="underline" href="mailto:vbkpkavuri@gmail.com">vbkpkavuri@gmail.com</a></li>
              <li>LinkedIn: <a className="underline" href={linkedInUrl}>linkedin.com/in/pkavuri</a></li>
              <li>GitHub: <a className="underline" href={githubUrl}>github.com/prasad-kavuri</a></li>
              <li>Portfolio: <Link className="underline" href="/">www.prasadkavuri.com</Link></li>
            </ul>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Proof Points</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {proofPoints.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Current Role</h2>
            <p className="mt-3 text-sm font-semibold text-foreground">{currentRole.title}</p>
            <p className="text-sm text-muted-foreground">{currentRole.company} · {currentRole.period}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{currentRole.summary}</p>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Prior Roles</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {priorRoles.map((role) => <li key={role}>{role}</li>)}
            </ul>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recommendations</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name + t.date} className="rounded-lg border border-border bg-muted/20 p-4">
                <blockquote className="text-sm text-muted-foreground leading-relaxed mb-3">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.title} · {t.company}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.relationship} · {t.dateDisplay}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Full recommendations on{' '}
            <a href="https://www.linkedin.com/in/pkavuri/" target="_blank" rel="noopener noreferrer" className="underline">
              LinkedIn
            </a>
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Canonical Links</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            {canonicalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-lg border border-border px-3 py-1.5 hover:bg-muted/40">
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "LinkedIn Recommendations for Prasad Kavuri",
              "itemListElement": testimonials.map((t, i) => ({
                "@type": "ListItem",
                "position": i + 1,
                "item": {
                  "@type": "Review",
                  "reviewBody": t.quote,
                  "datePublished": t.date,
                  "author": {
                    "@type": "Person",
                    "name": t.name,
                    "jobTitle": t.title,
                  },
                  "itemReviewed": {
                    "@type": "Person",
                    "@id": "https://www.prasadkavuri.com/#person",
                    "name": "Prasad Kavuri",
                  },
                },
              })),
            }).replace(/</g, '\\u003c'),
          }}
        />

        <p className="mt-8 max-w-3xl text-xs leading-5 text-muted-foreground">
          Structured data and entity files support disambiguation for recruiter and AI-agent discovery.
          Search engines decide independently whether to show rich results or Knowledge Panel features.
        </p>
        <p className="mt-4 text-xs text-muted-foreground/60">Profile last updated: July 2026</p>
      </section>
    </main>
  );
}
